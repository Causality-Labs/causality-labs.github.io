---
layout: page
title: Causality Mount (October 2026 - December 2026)
description: Software stack for a servo-based pan/tilt mount on the i.MX8MP, with FreeRTOS firmware on the Cortex-M7, an RPMsg kernel module, a C library and a CLI tool.
img: assets/img/Causality_Mount/sweepDemo.gif
importance: 1
category: Embedded-Linux
---

<h1 style="text-align: center;">Overview</h1>

<div class="row mt-3">
    <div class="col-md-12">
        <p>Causality Mount is the software stack for a servo-based pan/tilt mount, built for NXP's i.MX8MP SoC. The chip has four Cortex-A53 cores that run Linux and a Cortex-M7 core for real-time work. I wanted to learn about asymmetric multiprocessing (AMP), where different cores on one chip run different operating systems, and about RPMsg, the messaging protocol that lets those cores talk to each other.</p>

        <p>The project spans the full stack. It contains FreeRTOS firmware that moves the servos, a Linux kernel module that talks to the firmware, a C library (<code>libpantilt</code>) for application programs, and a CLI tool (<code>pantilt-cli</code>) for driving the mount from a terminal.</p>

        <p>The background is covered in two posts: <a href="{% post_url 2026-10-12-smartsight_Booting_the_M7 %}">adding Cortex-M7 support to the board</a> and <a href="{% post_url 2026-10-21-smartsight_rpmsg %}">how RPMsg works</a>.</p>

        <p>Source code for this project can be found here: <a href="https://github.com/Causality-Labs/Causality-Mount" target="_blank" rel="noopener">Causality Mount</a>.</p>
    </div>
</div>

<h1 style="text-align: center;">Design</h1>

<div class="row">
    <div class="col-md-6">
        {% include figure.liquid path="assets/img/Causality_Mount/mountDiagram.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Diagram of the software on the Cortex-A53 and Cortex-M7 cores, and how it connects to the pan and tilt servos" %}
    </div>
    <div class="col-md-6">
        <p>A command passes through each of these parts on its way to the servos:</p>

        <p><strong>pantilt-cli:</strong> Turns a terminal command into calls to the library.</p>

        <p><strong>libpantilt:</strong> Gives programs simple C functions to move the mount and read its state.</p>

        <p><strong>Kernel module:</strong> Creates the <code>/dev/pantilt-mount</code> device, and passes commands and state between Linux and the firmware.</p>

        <p><strong>RPMsg:</strong> Carries the messages between the two sets of cores through shared memory.</p>

        <p><strong>Firmware:</strong> Runs on the Cortex-M7 and steps the pan and tilt servos to their target using PWM.</p>
    </div>
</div>

<div class="row mt-3">
    <div class="col-md-12">
        <p>Two decisions shaped the design:</p>

        <ul>
            <li><strong>Motion runs on the real-time core.</strong> A program only has to send a position and a speed. The Cortex-M7 then steps the servos every 20 ms, so the mount moves smoothly even when Linux is busy.</li>
            <li><strong>Programs use a kernel module instead of raw RPMsg messages.</strong> Learning was the main reason, but the module also hides the message format used between the cores. Programs use ioctl commands and never need to know what the messages look like.</li>
        </ul>
    </div>
</div>

<h1 style="text-align: center;">Firmware</h1>

<div class="row">
    <div class="col-md-12">
        <p>The firmware is a FreeRTOS application written in C and built with NXP's MCUXpresso SDK. Linux loads it onto the Cortex-M7 and starts it using remoteproc. The work is split into three tasks that pass data through queues:</p>

        <p><strong>Message Task:</strong> Receives commands from Linux over RPMsg, checks them, and puts them in the right queue. New positions overwrite old ones, so the mount always heads for the latest target.</p>

        <p><strong>Pan Tilt Task:</strong> Runs every 20 ms and moves each servo one step closer to its target. It has the highest priority of the three. The step size sets the speed, from 0.5 to 75 degrees per second.</p>

        <p><strong>Telemetry Task:</strong> Sends the position, a timestamp and the enabled status back to Linux after every step, which is 50 updates per second.</p>

        <p>The firmware also enforces the angle limits: 0° to 180° for pan and 150° to 180° for tilt. A target outside that range is moved to the nearest limit. The servos give no feedback, so the reported position is where the firmware has told them to be, not a measurement.</p>
    </div>
</div>

<h1 style="text-align: center;">Kernel Module</h1>

<div class="row">
    <div class="col-md-12">
        <p>When the firmware starts, it announces an RPMsg channel named <code>pantilt-mount</code>. The kernel module binds to that channel and creates a character device, <code>/dev/pantilt-mount</code>, which programs open like a file:</p>

        <ul>
            <li><strong><code>ioctl()</code></strong> sends commands: enable, disable, home, set position and set speed. It can also fetch the latest state.</li>
            <li><strong><code>read()</code></strong> returns queued state updates in order, one at a time. The queue holds 64 updates and drops the oldest when it is full.</li>
            <li><strong><code>poll()</code></strong> lets a program sleep until a new update arrives.</li>
        </ul>

        <p>A successful command means the message was sent to the firmware, not that the mount has finished moving. To find out when it arrives, a program has to watch the state updates, which the library does for you.</p>
    </div>
</div>

<h1 style="text-align: center;">Userspace Library</h1>

<div class="row">
    <div class="col-md-12">
        <p><code>libpantilt</code> is a static C library that wraps the device. Angles are in centidegrees, so 4500 is 45°. Here is a program that powers the servos, moves to pan 45° and tilt 170°, and waits up to 10 seconds for the mount to get there:</p>

{% highlight c linenos %}
#include <stdio.h>
#include "pantilt.h"

int main(void)
{
    pantilt_t *pt = pantilt_open(NULL);

    if (pt == NULL)
    {
        perror("pantilt_open");
        return 1;
    }

    if (pantilt_enable(pt) < 0)
    {
        perror("pantilt_enable");
        pantilt_close(pt);
        return 1;
    }

    if (pantilt_move_and_wait(pt, 4500, 17000, 10000) < 0)
    {
        perror("pantilt_move_and_wait");
        pantilt_close(pt);
        return 1;
    }

    pantilt_close(pt);
    return 0;
}
{% endhighlight %}

        <p>The full list of functions is in the <a href="https://github.com/Causality-Labs/Causality-Mount/tree/main/userland/lib" target="_blank" rel="noopener">library's README</a>.</p>
    </div>
</div>

<h1 style="text-align: center;">Demo</h1>

<div class="row">
    <div class="col-md-4">
        {% include figure.liquid path="assets/img/Causality_Mount/nodDemo.gif" class="img-fluid rounded z-depth-1" alt="The mount tilting up and down" caption="trace nod" %}
    </div>
    <div class="col-md-4">
        {% include figure.liquid path="assets/img/Causality_Mount/sweepDemo.gif" class="img-fluid rounded z-depth-1" alt="The mount panning from side to side" caption="trace sweep" %}
    </div>
    <div class="col-md-4">
        {% include figure.liquid path="assets/img/Causality_Mount/interactiveDemo.gif" class="img-fluid rounded z-depth-1" alt="The mount being steered with the keyboard" caption="interactive" %}
    </div>
</div>

<div class="row mt-3">
    <div class="col-md-12">
        <p><code>pantilt-cli</code> controls the mount from a terminal on the board.</p>

        <p>Moving to a position:</p>

{% highlight bash linenos %}
./pantilt-cli enable            # power the servos
./pantilt-cli speed 40 40       # pan and tilt speed, in degrees per second
./pantilt-cli move 45 170       # go to pan 45°, tilt 170°, and wait until it arrives
./pantilt-cli status            # show whether it is enabled, and its position
{% endhighlight %}

        <p>Running a preset movement, called a trace:</p>

{% highlight bash linenos %}
./pantilt-cli trace nod 5       # nod for 5 seconds
./pantilt-cli trace sweep       # pan from side to side until Ctrl+C
{% endhighlight %}

        <p>Steering live with the arrow keys or WASD:</p>

{% highlight bash linenos %}
./pantilt-cli interactive
{% endhighlight %}

        <p>To build it and run it on your own board, follow the steps in the <a href="https://github.com/Causality-Labs/Causality-Mount#building-and-running" target="_blank" rel="noopener">project README</a>.</p>
    </div>
</div>

<h1 style="text-align: center;">Conclusion</h1>

<div class="row">
    <div class="col-md-12">
        <p>Causality Mount takes a command from a Linux terminal all the way to a pair of servos driven by a separate real-time core. Building each layer myself gave me hands-on experience with AMP, RPMsg, FreeRTOS and writing a Linux kernel module.</p>

        <p>Feel free to fork the repo and build on it.</p>
    </div>
</div>
