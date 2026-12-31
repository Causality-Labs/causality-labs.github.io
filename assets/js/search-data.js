// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "Blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Some projects I have worked on I have split the according if they are MCU, FPGA or Embedded Linux based.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-repositories",
          title: "Repositories",
          description: "My public github repositories",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "post-understanding-the-rpmsg-architecture-smartsight-p2",
        
          title: "Understanding the RPMsg architecture (smartsight P2)",
        
        description: "A look at how RPMsg lets the Cortex-A53 cores and the Cortex-M7 on the i.MX 8M Plus talk to each other.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/smartsight_rpmsg/";
          
        },
      },{id: "post-adding-cortex-m7-support-to-the-frdm-i-mx8mp-bsp-smartsight-p1",
        
          title: "Adding Cortex-M7 support to the FRDM-i.MX8MP BSP (smartsight P1)",
        
        description: "How to add Cortex-M7 support to the FRDM-i.MX8MP Yocto BSP so Linux can boot and talk to the M7 core.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/smartsight_Booting_the_M7/";
          
        },
      },{id: "post-the-smartsight-project",
        
          title: "The smartsight project",
        
        description: "Introducing smartsight, real-time object tracking on a heterogeneous i.MX8MP (A53 + NPU + M7).",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/smartsight_Project/";
          
        },
      },{id: "post-mcu-co-how-to-write-a-command-line-tool-in-c-mcu-co-p9",
        
          title: "mcu-co How to write a command-line tool in C (mcu-co P9)",
        
        description: "How the mcu-co SDK&#39;s command-line tool turns shell words into library calls with a table of commands, using mcu-co-cli as the example",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_CLI/";
          
        },
      },{id: "post-mcu-co-how-to-create-a-shared-library-in-linux-mcu-co-p8",
        
          title: "mcu-co How to create a shared library in Linux (mcu-co P8)",
        
        description: "What a shared library is on Linux and how to design a C API around one, using the mcu-co SDK as the example",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_Shared_Library_Linux/";
          
        },
      },{id: "post-mcu-co-how-to-unit-test-embedded-c-mcu-co-p7",
        
          title: "mcu-co How to unit test embedded C (mcu-co P7)",
        
        description: "How to unit test embedded C , using the mcu-co&#39;s modules as an example",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_unit_tests/";
          
        },
      },{id: "post-mcu-co-how-to-write-gpio-and-pwm-controllers-mcu-co-p6",
        
          title: "mcu-co How to write GPIO and PWM controllers (mcu-co P6)",
        
        description: "How to decode a validated command payload into pin and channel actions on real hardware, using the mcu-co GPIO and PWM controllers as the example",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_gpio_and_pwm_controllers/";
          
        },
      },{id: "post-mcu-co-how-to-write-a-command-dispatcher-mcu-co-p5",
        
          title: "mcu-co How to write a command dispatcher (mcu-co P5)",
        
        description: "How to route commands to their handlers with a table of function pointers instead of a giant switch statement, using the mcu-co command dispatcher as the example",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_Command_Dispatcher/";
          
        },
      },{id: "post-mcu-co-how-to-write-a-state-machine-mcu-co-p4",
        
          title: "mcu-co How to write a state machine (mcu-co P4)",
        
        description: "How to turn a stream of bytes into complete messages with a state machine in C, using the mcu-co frame parser as the example",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_State_Machine/";
          
        },
      },{id: "post-mcu-co-how-to-write-a-type-agnostic-ring-buffer-mcu-co-p3",
        
          title: "mcu-co How to write a type agnostic Ring Buffer (mcu-co P3)",
        
        description: "How to write a type agnostic ring buffer in C, the ring buffer can be used for any data struct.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_Type_Agnostic_Ring_Buffer/";
          
        },
      },{id: "post-mcu-co-how-to-write-a-uart-driver-mcu-co-p2",
        
          title: "mcu-co How to write a UART driver (mcu-co P2)",
        
        description: "Learn the fundamentals of writing a good driver by writing one for a UART peripheral",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_How_to_write_good_Driver/";
          
        },
      },{id: "post-mcu-co-proposal-mcu-co-p1",
        
          title: "mcu-co Proposal (mcu-co P1)",
        
        description: "Introducing mcu-co, which pairs a Linux host with a dedicated microcontroller to give it deterministic pin control without a real-time kernel",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/mcu-co_Proposal/";
          
        },
      },{id: "post-building-envsensord-in-yocto-p6",
        
          title: "Building envsensord in Yocto P6",
        
        description: "Writing a Yocto recipe to build and deploy envsensord as a Daemon",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Yocto-envsensord-recipe/";
          
        },
      },{id: "post-adding-bme280-kernel-support-in-yocto-p5",
        
          title: "Adding BME280 Kernel Support in Yocto P5",
        
        description: "Adding device tree and kernel driver support for the BME280 sensor using Yocto",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Yocto-BME280-Kernel-Support/";
          
        },
      },{id: "post-yocto-sdk-p4",
        
          title: "Yocto-SDK P4",
        
        description: "Deploying a Yocto SDK in a Docker Container for Embedded Linux Development",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Yocto-SDK/";
          
        },
      },{id: "post-creating-a-new-yocto-meta-layer-p3",
        
          title: "Creating a new Yocto Meta Layer P3",
        
        description: "Showcasing how to create a new Yocto Layer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Creating-new-meta-layer/";
          
        },
      },{id: "post-booting-an-image-from-a-remote-source-p2",
        
          title: "Booting an Image from a remote source P2",
        
        description: "Showcasing how to boot the rootfs, kernel and dtb remotely vis NFS and TFTP",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Booting-Embedded-Linux-Image-Remotely/";
          
        },
      },{id: "post-a-quick-guide-on-docker-basics",
        
          title: "A quick guide on Docker basics",
        
        description: "A post about my experience getting started with Docker",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Docker_Basics/";
          
        },
      },{id: "post-getting-started-with-yocto-poky-and-first-image-p1",
        
          title: "Getting started with Yocto (Poky and First Image) P1",
        
        description: "Documenting using yocto in my Personal Life",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Yocto_Intro/";
          
        },
      },{id: "post-getting-started-with-zephyr",
        
          title: "Getting started with Zephyr",
        
        description: "A post about my experience getting started with Zephyr",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/Zephry_Intro/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-ble-ecg-logger-january-2024",
          title: 'BLE ECG Logger (January 2024)',
          description: "Award-winning Bluetooth Low Energy ECG monitoring system that captures and wirelessly transmits heart activity data - 1st Place Winner at HackED 2024 Hackathon",
          section: "Projects",handler: () => {
              window.location.href = "/projects/BLE_ECG_Logger/";
            },},{id: "projects-ble-proximity-detector-may-2023-december-2023",
          title: 'BLE Proximity Detector (May 2023 - December 2023)',
          description: "A Bluetooth Low Energy system for real-time proximity detection between electromagnetic sensors and probes, featuring dual PCB modules and a custom PC interface with visual and audio feedback",
          section: "Projects",handler: () => {
              window.location.href = "/projects/BLE_Prox_Dect/";
            },},{id: "projects-causality-mount-october-2026-december-2026",
          title: 'Causality Mount (October 2026 - December 2026)',
          description: "Software stack for a servo-based pan/tilt mount on the i.MX8MP, with FreeRTOS firmware on the Cortex-M7, an RPMsg kernel module, a C library and a CLI tool.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Causality_Mount/";
            },},{id: "projects-causality-soc-june-2025-august-2025",
          title: 'Causality SoC (June 2025 - August 2025)',
          description: "Custom FPGA SoC on Basys 3 using Verilog and C, featuring a flexible HAL and Snake game demo",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Causality_SoC/";
            },},{id: "projects-envsensord-december-2025-january-2026",
          title: 'envsensord (December 2025 - January 2026)',
          description: "Environmental sensor daemon that exposes BME280 temperature, pressure, and humidity data over TCP/IP with C++ and Python client implementations for remote monitoring.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/Env_Sensor_Daemon/";
            },},{id: "projects-mcu-co-sdk-september-2026-october-2026",
          title: 'mcu-co SDK (September 2026- October 2026)',
          description: "Linux SDK for mcu-co, a C shared library, CLI tool and example programs that let a Linux host drive the MCU co-processor over a serial link.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mcu_co(Host)/";
            },},{id: "projects-mcu-co-firmware-february-2026-september-2026",
          title: 'mcu-co Firmware (February 2026 - September 2026)',
          description: "Real-time co-processor that connects to a Linux host to receive commands, letting the MCU handle low latency deterministic pin work.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/mcu_co(MCU)/";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/resume.pdf", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/ime-asamudo", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
