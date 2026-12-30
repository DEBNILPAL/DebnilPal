/**
 * Central site data for Debnil Pal's portfolio.
 * Edit this file to update Talks, Uses/Tools, Bookmarks, and Newsletter details.
 */

export interface TalkItem {
    title: string;
    speaker: string;
    event: string;
    date: string;
    location: string;
    category: "AI & LLMs" | "ML & Deep Learning" | "CS & Software Eng" | "Cybersecurity" | "Robotics & Hardware" | "Tech Podcasts";
    type: "Talk" | "Lecture Series" | "Podcast" | "Workshop" | "Course";
    summary: string;
    whyWatch: string;
    videoUrl?: string;
    slidesUrl?: string;
    repoUrl?: string;
    tags: string[];
}

export interface UseItem {
    name: string;
    description: string;
    url?: string;
    docsUrl?: string;
    amazonUrl?: string;
    flipkartUrl?: string;
    badge?: string;
}

export interface UseCategory {
    category: string;
    description: string;
    items: UseItem[];
}

export interface BookmarkItem {
    title: string;
    url: string;
    author?: string;
    category: "Articles" | "Papers" | "Books" | "Videos" | "Tools" | "Courses";
    note: string;
    tags: string[];
}

export const newsletterConfig = {
    enabled: true,
    heading: "Stay In The Loop",
    description: "Occasional notes on AI/ML, Deep Learning, Cybersecurity, Robotics, and systems engineering. No spam—unsubscribe anytime.",
    url: import.meta.env.PUBLIC_NEWSLETTER_URL || "",
    buttonLabel: "Subscribe",
    rssLabel: "RSS Feed"
};

export const talks: TalkItem[] = [
    // AI & LLMs
    {
        title: "Intro to Large Language Models",
        speaker: "Andrej Karpathy",
        event: "YouTube Keynote (1-Hour Classic)",
        date: "2023",
        location: "Online",
        category: "AI & LLMs",
        type: "Talk",
        summary: "A crystal-clear one-hour tour of how modern LLMs actually work—pretraining, fine-tuning, tool use, security risks, and the future LLM OS.",
        whyWatch: "Best single video to start understanding ChatGPT, Claude, and open-weights LLMs without getting lost in heavy math.",
        videoUrl: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
        tags: ["AI", "LLM", "Beginner-Friendly"]
    },
    {
        title: "Stanford CS224N: NLP with Deep Learning",
        speaker: "Christopher Manning & Team",
        event: "Stanford University",
        date: "Annual",
        location: "Stanford / Online",
        category: "AI & LLMs",
        type: "Lecture Series",
        summary: "Stanford's flagship course covering word vectors, RNNs, attention, Transformers, pretraining, and modern LLM post-training.",
        whyWatch: "Ideal for students who want real university-grade depth in NLP and language models.",
        videoUrl: "https://web.stanford.edu/class/cs224n/",
        tags: ["Stanford", "Transformers", "NLP"]
    },
    {
        title: "Deep Dive into LLMs like ChatGPT",
        speaker: "Andrej Karpathy",
        event: "YouTube Technical Deep Dive",
        date: "2025",
        location: "Online",
        category: "AI & LLMs",
        type: "Talk",
        summary: "Explains tokenization, internet pretraining, supervised fine-tuning, hallucinations, tool use, and reinforcement learning reasoning step by step.",
        whyWatch: "Turns every buzzword about modern AI assistants into clear, practical intuition.",
        videoUrl: "https://www.youtube.com/watch?v=7xTGNNLPyMI",
        tags: ["AI", "LLM", "Deep Dive"]
    },

    // ML & Deep Learning
    {
        title: "Neural Networks (Visual Series)",
        speaker: "Grant Sanderson (3Blue1Brown)",
        event: "3Blue1Brown",
        date: "Classic Series",
        location: "YouTube",
        category: "ML & Deep Learning",
        type: "Lecture Series",
        summary: "Gorgeous animations explaining neurons, gradient descent, backpropagation, and Transformer attention visually from first principles.",
        whyWatch: "Watch this before memorizing formulas—you will literally *see* how learning works.",
        videoUrl: "https://www.3blue1brown.com/topics/neural-networks",
        tags: ["Visual", "Deep Learning", "Math"]
    },
    {
        title: "MIT 6.S191: Introduction to Deep Learning",
        speaker: "Alexander Amini & Ava Amini",
        event: "MIT",
        date: "Annual",
        location: "MIT / Online",
        category: "ML & Deep Learning",
        type: "Course",
        summary: "MIT's energetic, fast-paced deep learning bootcamp covering neural nets, computer vision, sequence models, generative AI, and RL.",
        whyWatch: "Great for students who want crisp slides, clean visuals, and real PyTorch/TensorFlow labs.",
        videoUrl: "https://introtodeeplearning.com/",
        tags: ["MIT", "Deep Learning", "PyTorch"]
    },
    {
        title: "Stanford CS229: Machine Learning",
        speaker: "Andrew Ng & Tengyu Ma",
        event: "Stanford University",
        date: "Classic Course",
        location: "Stanford / Online",
        category: "ML & Deep Learning",
        type: "Lecture Series",
        summary: "The legendary Stanford course covering supervised learning, bias-variance, SVMs, neural networks, clustering, and learning theory.",
        whyWatch: "Builds rock-solid mathematical foundations that last your entire ML career.",
        videoUrl: "https://cs229.stanford.edu/",
        tags: ["Stanford", "ML", "Foundations"]
    },

    // CS & Software Engineering
    {
        title: "The Missing Semester of Your CS Education",
        speaker: "Anish Athalye, Jon Gjengset & Jose Javier",
        event: "MIT CSAIL",
        date: "Classic Series",
        location: "MIT / Online",
        category: "CS & Software Eng",
        type: "Course",
        summary: "Teaches the practical tools classes skip: Linux shell, Vim/editors, Git, debugging, profiling, data wrangling, and security hygiene.",
        whyWatch: "Makes you immediately faster and more confident in every coding project and internship.",
        videoUrl: "https://missing.csail.mit.edu/",
        tags: ["MIT", "Git", "Linux", "Tooling"]
    },
    {
        title: "MIT 6.5840 (6.824): Distributed Systems",
        speaker: "Robert Morris",
        event: "MIT",
        date: "Annual",
        location: "MIT / Online",
        category: "CS & Software Eng",
        type: "Lecture Series",
        summary: "Paper-driven lectures explaining MapReduce, Raft consensus, replication, fault tolerance, and scalable storage systems.",
        whyWatch: "Essential for anyone aiming for backend, infrastructure, or senior software engineering roles.",
        videoUrl: "https://pdos.csail.mit.edu/6.824/",
        tags: ["MIT", "Distributed Systems", "Backend"]
    },
    {
        title: "Harvard CS50: Introduction to Computer Science",
        speaker: "David J. Malan",
        event: "Harvard University",
        date: "Annual",
        location: "Harvard / Online",
        category: "CS & Software Eng",
        type: "Course",
        summary: "The world's most engaging intro to CS—covering C, memory, algorithms, Python, SQL, and web development.",
        whyWatch: "Unmatched teaching energy for strengthening your core CS mental models.",
        videoUrl: "https://cs50.harvard.edu/x/",
        tags: ["Harvard", "CS", "Beginner-Friendly"]
    },

    // Cybersecurity
    {
        title: "MIT 6.858: Computer Systems Security",
        speaker: "Nickolai Zeldovich & James Mickens",
        event: "MIT CSAIL",
        date: "Classic Course",
        location: "MIT / Online",
        category: "Cybersecurity",
        type: "Lecture Series",
        summary: "Covers real-world buffer overflows, privilege separation, sandboxing, web security, TLS, and modern threat modeling.",
        whyWatch: "Teaches you to think clearly like both an attacker and a careful systems defender.",
        videoUrl: "https://css.csail.mit.edu/6.858/",
        tags: ["MIT", "Security", "Systems"]
    },
    {
        title: "Computerphile: Security & Cryptography Talks",
        speaker: "Dr. Mike Pound & Guests",
        event: "Computerphile",
        date: "Ongoing",
        location: "YouTube",
        category: "Cybersecurity",
        type: "Talk",
        summary: "Short, easy-to-follow whiteboard talks breaking down SQL injection, hashing, password cracking, HTTPS, and encryption.",
        whyWatch: "Perfect 10-minute coffee breaks that make security concepts stick immediately.",
        videoUrl: "https://www.youtube.com/@Computerphile",
        tags: ["YouTube", "Crypto", "Web Security"]
    },

    // Robotics & Hardware
    {
        title: "Stanford CS237A: Principles of Robot Autonomy",
        speaker: "Marco Pavone & Team",
        event: "Stanford University",
        date: "Annual",
        location: "Stanford / Online",
        category: "Robotics & Hardware",
        type: "Lecture Series",
        summary: "Covers kinematics, control, path planning, sensors, localization, and SLAM using real robotic examples.",
        whyWatch: "Best bridge from Arduino/ESP32 projects into real autonomous robotics.",
        videoUrl: "https://stanfordasl.github.io/cs237a/",
        tags: ["Stanford", "Robotics", "SLAM"]
    },
    {
        title: "Build an 8-Bit Computer From Scratch",
        speaker: "Ben Eater",
        event: "YouTube Hardware Series",
        date: "Classic Series",
        location: "YouTube",
        category: "Robotics & Hardware",
        type: "Lecture Series",
        summary: "Builds a working programmable CPU out of simple breadboard chips—explaining clocks, registers, ALU, and assembly hands on.",
        whyWatch: "Removes all mystery around how hardware and code actually talk to each other.",
        videoUrl: "https://eater.net/8bit",
        tags: ["Hardware", "Embedded", "CPU"]
    },
    {
        title: "MIT Robotic Manipulation",
        speaker: "Russ Tedrake",
        event: "MIT",
        date: "Annual",
        location: "MIT / Online",
        category: "Robotics & Hardware",
        type: "Course",
        summary: "Visual, physics-rich lectures and interactive notebooks exploring perception, planning, and control for real robots.",
        whyWatch: "Pairs clean theory directly with interactive browser simulations.",
        videoUrl: "https://manipulation.csail.mit.edu/",
        tags: ["MIT", "Robotics", "Control"]
    },

    // Tech Podcasts
    {
        title: "Latent Space: The AI Engineer Podcast",
        speaker: "swyx & Alessio",
        event: "Podcast",
        date: "Weekly",
        location: "YouTube / Audio",
        category: "Tech Podcasts",
        type: "Podcast",
        summary: "Deep engineering conversations with builders behind RAG, agents, evals, GPUs, and modern AI products.",
        whyWatch: "Keeps you sharp on what *real* AI engineers ship in production every week.",
        videoUrl: "https://www.latent.space/podcast",
        tags: ["AI Engineering", "Podcast", "Production"]
    },
    {
        title: "Dwarkesh Podcast",
        speaker: "Dwarkesh Patel",
        event: "Podcast",
        date: "Bi-weekly",
        location: "YouTube / Audio",
        category: "Tech Podcasts",
        type: "Podcast",
        summary: "Thoughtful long-form interviews with AI researchers, scientists, and engineers on scaling laws, reasoning, and history of tech.",
        whyWatch: "Deeply researched questions that go way beyond surface-level hype.",
        videoUrl: "https://www.dwarkeshpatel.com/podcast",
        tags: ["Research", "Podcast", "AI"]
    },
    {
        title: "Lex Fridman Podcast",
        speaker: "Lex Fridman",
        event: "Podcast",
        date: "Ongoing",
        location: "YouTube / Audio",
        category: "Tech Podcasts",
        type: "Podcast",
        summary: "Long-form conversations with pioneers across AI, robotics, programming languages, cybersecurity, and physics.",
        whyWatch: "Great background listening for inspiration, career stories, and big-picture ideas.",
        videoUrl: "https://lexfridman.com/podcast/",
        tags: ["AI", "Science", "Podcast"]
    },
    {
        title: "Practical AI",
        speaker: "Chris Benson & Daniel Whitenack",
        event: "Changelog Network",
        date: "Weekly",
        location: "Audio / Web",
        category: "Tech Podcasts",
        type: "Podcast",
        summary: "Accessible, grounded episodes focused on real-world machine learning, MLOps, and practical AI deployments.",
        whyWatch: "Friendly and jargon-free—ideal for students building their first real AI projects.",
        videoUrl: "https://changelog.com/practicalai",
        tags: ["ML", "MLOps", "Podcast"]
    }
];

export const usesCategories: UseCategory[] = [
    {
        category: "Workstation & Hardware",
        description: "The laptops, displays, peripherals, and multi-monitor hub that power my coding, ML experiments, and daily setup.",
        items: [
            {
                name: "ASUS TUF Gaming A15 (Ryzen 7 · RTX 3050)",
                description: "Primary machine for Deep Learning, PyTorch GPU training, Computer Vision, Docker, and heavy multitasking.",
                url: "https://www.asus.com/in/laptops/for-gaming/tuf-gaming/asus-tuf-gaming-a15-2023/",
                amazonUrl: "https://www.amazon.in/s?k=ASUS+TUF+Gaming+A15+Ryzen+7+RTX+3050",
                flipkartUrl: "https://www.flipkart.com/search?q=ASUS+TUF+Gaming+A15+Ryzen+7+RTX+3050",
                badge: "Primary"
            },
            {
                name: "HP 15s Laptop (Intel Core i3)",
                description: "Reliable everyday laptop I used for early coding, web development, coursework, notes, and college projects.",
                url: "https://www.hp.com/in-en/shop/laptops-tablets/personal-laptops/hp-laptops/hp-15s.html",
                amazonUrl: "https://www.amazon.in/s?k=HP+15s+Intel+Core+i3+laptop",
                flipkartUrl: "https://www.flipkart.com/search?q=HP+15s+Intel+Core+i3+laptop",
                badge: "Previous"
            },
            {
                name: "Acer Monitor",
                description: "Budget-friendly crisp external display extending screen real estate for coding, docs, and side-by-side debugging.",
                url: "https://www.acer.com/in-en/monitors",
                amazonUrl: "https://www.amazon.in/s?k=Acer+monitor+under+6000",
                flipkartUrl: "https://www.flipkart.com/search?q=Acer+monitor+under+6000",
                badge: "Display"
            },
            {
                name: "Dell Monitor",
                description: "Clean, reliable secondary monitor great for reading research papers, terminals, and live previews comfortably.",
                url: "https://www.dell.com/en-in/shop/monitors-monitor-accessories/ar/8141",
                amazonUrl: "https://www.amazon.in/s?k=Dell+monitor+under+6000",
                flipkartUrl: "https://www.flipkart.com/search?q=Dell+monitor+under+6000",
                badge: "Display"
            },
            {
                name: "Zebronics Transformer Keyboard & Mouse Set",
                description: "Backlit wired gaming keyboard and precision mouse combo built for long coding, study, and build sessions.",
                url: "https://zebronics.com/products/zeb-transformer",
                amazonUrl: "https://amzn.in/d/0doHp4Ct",
                flipkartUrl: "https://www.flipkart.com/search?q=Zebronics+Transformer+keyboard+mouse+combo",
                badge: "Peripherals"
            },
            {
                name: "Jabra Headphones",
                description: "Clear audio and comfortable fit for lectures, tech podcasts, meetings, and focused deep-work sessions.",
                url: "https://www.jabra.in/",
                amazonUrl: "https://www.amazon.in/s?k=Jabra+headphones",
                flipkartUrl: "https://www.flipkart.com/search?q=Jabra+headphones",
                badge: "Audio"
            },
            {
                name: "Lenovo ThinkPad Dock / Hub (Multi-Display)",
                description: "Docking junction that connects multiple external displays, keyboard/mouse, and accessories cleanly through one link.",
                url: "https://www.lenovo.com/in/en/c/accessories-and-software/docking/",
                amazonUrl: "https://www.amazon.in/s?k=Lenovo+ThinkPad+docking+station+multi+display",
                flipkartUrl: "https://www.flipkart.com/search?q=Lenovo+ThinkPad+docking+station+multi+display",
                badge: "Dock"
            }
        ]
    },
    {
        category: "ML / AI & Deep Learning Stack",
        description: "Core frameworks and libraries for training, evaluating, optimizing, and serving AI models.",
        items: [
            { name: "PyTorch", description: "Primary deep learning framework for CNNs, Transformers, CV, and custom training loops.", url: "https://pytorch.org", docsUrl: "https://pytorch.org/docs/stable/index.html", badge: "Core" },
            { name: "Hugging Face Transformers", description: "Pretrained LLMs, tokenizers, fine-tuning, and inference pipelines.", url: "https://huggingface.co", docsUrl: "https://huggingface.co/docs/transformers/index", badge: "Core" },
            { name: "Scikit-learn", description: "Classical machine learning, pipelines, preprocessing, and model evaluation.", url: "https://scikit-learn.org", docsUrl: "https://scikit-learn.org/stable/user_guide.html" },
            { name: "XGBoost & LightGBM", description: "Gradient boosted decision trees for high-accuracy tabular ML.", url: "https://xgboost.ai", docsUrl: "https://xgboost.readthedocs.io/en/stable/" },
            { name: "OpenCV", description: "Computer vision, image filtering, object tracking, and camera pipelines.", url: "https://opencv.org", docsUrl: "https://docs.opencv.org/4.x/" },
            { name: "FastAPI", description: "Typed, high-performance Python APIs for deploying ML inference services.", url: "https://fastapi.tiangolo.com", docsUrl: "https://fastapi.tiangolo.com/tutorial/" },
            { name: "ONNX Runtime", description: "Cross-platform, accelerated inference across CPU, GPU, and edge devices.", url: "https://onnxruntime.ai", docsUrl: "https://onnxruntime.ai/docs/" },
            { name: "LangGraph & LangChain", description: "Agentic workflows, RAG orchestration, tool calling, and structured evaluation.", url: "https://www.langchain.com", docsUrl: "https://python.langchain.com/docs/introduction/" }
        ]
    },
    {
        category: "Robotics, Arduino & Embedded Systems",
        description: "Microcontrollers, middleware, simulators, and hardware design tools for building real physical systems.",
        items: [
            { name: "Arduino IDE & Core", description: "Rapid prototyping for AVR, SAMD, and ARM microcontrollers, sensors, and actuators.", url: "https://www.arduino.cc", docsUrl: "https://docs.arduino.cc/", badge: "Hardware" },
            { name: "ESP32 / ESP-IDF", description: "Wi-Fi + BLE dual-core microcontrollers for connected IoT and telemetry nodes.", url: "https://www.espressif.com/en/products/socs/esp32", docsUrl: "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/", badge: "IoT" },
            { name: "ROS 2 (Robot Operating System)", description: "Industry-standard middleware for robot nodes, topics, TF2, navigation, and control.", url: "https://www.ros.org", docsUrl: "https://docs.ros.org/en/jazzy/index.html", badge: "Robotics" },
            { name: "Raspberry Pi OS", description: "Linux single-board computer for edge CV, autonomy stacks, and sensor fusion.", url: "https://www.raspberrypi.com", docsUrl: "https://www.raspberrypi.com/documentation/" },
            { name: "PlatformIO", description: "Modern embedded build system, library manager, and unit tester inside VS Code.", url: "https://platformio.org", docsUrl: "https://docs.platformio.org/en/latest/" },
            { name: "Gazebo Sim", description: "3D physics simulator for testing mobile robots, sensors, and controllers before hardware.", url: "https://gazebosim.org", docsUrl: "https://gazebosim.org/docs/latest/" },
            { name: "KiCad EDA", description: "Open-source schematic capture and multi-layer PCB layout suite.", url: "https://www.kicad.org", docsUrl: "https://docs.kicad.org/" },
            { name: "STM32 & FreeRTOS", description: "Deterministic real-time control firmware on ARM Cortex-M microcontrollers.", url: "https://www.freertos.org", docsUrl: "https://www.freertos.org/Documentation/RTOS_book.html" },
            { name: "MQTT & Mosquitto", description: "Lightweight pub/sub messaging protocol connecting IoT sensors to cloud backends.", url: "https://mqtt.org", docsUrl: "https://mosquitto.org/documentation/" },
            { name: "MicroPython", description: "Lean Python 3 runtime directly on ESP32, RP2040, and STM32 boards.", url: "https://micropython.org", docsUrl: "https://docs.micropython.org/en/latest/" }
        ]
    },
    {
        category: "Cybersecurity & AppSec Toolkit",
        description: "Network analysis, web security testing, hardening, and threat-modeling references.",
        items: [
            { name: "OWASP Top 10 & ASVS", description: "Web application vulnerability standards and verification checklists.", url: "https://owasp.org", docsUrl: "https://owasp.org/www-project-top-ten/", badge: "Standard" },
            { name: "Wireshark", description: "Deep packet inspection and network protocol analysis.", url: "https://www.wireshark.org", docsUrl: "https://www.wireshark.org/docs/" },
            { name: "Burp Suite", description: "Web proxy, repeater, and vulnerability testing for HTTP/API security.", url: "https://portswigger.net/burp", docsUrl: "https://portswigger.net/burp/documentation" },
            { name: "Nmap", description: "Network discovery, port scanning, and service fingerprinting.", url: "https://nmap.org", docsUrl: "https://nmap.org/book/man.html" },
            { name: "Metasploit Framework", description: "Authorized penetration testing and exploit verification framework.", url: "https://www.metasploit.com", docsUrl: "https://docs.metasploit.com/" },
            { name: "Semgrep", description: "Fast static analysis for catching security bugs in codebases and CI.", url: "https://semgrep.dev", docsUrl: "https://semgrep.dev/docs/" }
        ]
    },
    {
        category: "Web, Databases & DevOps",
        description: "Production stack for shipping resilient web apps, APIs, and data systems.",
        items: [
            { name: "Astro", description: "Content-first, zero-JS-by-default web framework powering this portfolio.", url: "https://astro.build", docsUrl: "https://docs.astro.build/en/getting-started/", badge: "Daily" },
            { name: "Tailwind CSS", description: "Utility-first CSS engine with design tokens and responsive layouts.", url: "https://tailwindcss.com", docsUrl: "https://tailwindcss.com/docs/installation" },
            { name: "TypeScript", description: "Static typing across frontend, APIs, and developer tooling.", url: "https://www.typescriptlang.org", docsUrl: "https://www.typescriptlang.org/docs/" },
            { name: "PostgreSQL", description: "Relational database powerhouse with indexing, JSONB, and pgvector support.", url: "https://www.postgresql.org", docsUrl: "https://www.postgresql.org/docs/current/" },
            { name: "Redis", description: "In-memory cache, pub/sub broker, and rate-limiting data store.", url: "https://redis.io", docsUrl: "https://redis.io/docs/latest/" },
            { name: "Docker", description: "Reproducible containers for dev environments, ML serving, and CI/CD.", url: "https://www.docker.com", docsUrl: "https://docs.docker.com/" },
            { name: "Vercel", description: "Edge hosting, automatic previews, and security header configuration.", url: "https://vercel.com", docsUrl: "https://vercel.com/docs" },
            { name: "Git & GitHub Actions", description: "Version control, PR workflows, and automated security/test pipelines.", url: "https://github.com", docsUrl: "https://docs.github.com/en/actions" }
        ]
    },
    {
        category: "AI Testing, Eval & Observability",
        description: "Tools for testing software, LLM outputs, RAG grounding, and production reliability.",
        items: [
            { name: "Pytest", description: "Python unit, integration, and fixture-driven automated testing.", url: "https://pytest.org", docsUrl: "https://docs.pytest.org/en/stable/" },
            { name: "Playwright", description: "Reliable end-to-end browser testing across Chromium, Firefox, and WebKit.", url: "https://playwright.dev", docsUrl: "https://playwright.dev/docs/intro" },
            { name: "Ragas", description: "Automated evaluation metrics for RAG faithfulness and answer relevance.", url: "https://docs.ragas.io", docsUrl: "https://docs.ragas.io/en/stable/" },
            { name: "Promptfoo", description: "LLM prompt regression testing, red-teaming, and model comparisons.", url: "https://www.promptfoo.dev", docsUrl: "https://www.promptfoo.dev/docs/intro/" },
            { name: "MLflow", description: "Experiment tracking, model registry, and reproducible ML runs.", url: "https://mlflow.org", docsUrl: "https://mlflow.org/docs/latest/index.html" },
            { name: "Weights & Biases", description: "Deep learning training curves, sweeps, and artifact versioning.", url: "https://wandb.ai", docsUrl: "https://docs.wandb.ai/" }
        ]
    },
    {
        category: "Editor & Data Science Essentials",
        description: "Everyday tools for coding, notebooks, visualization, and documentation.",
        items: [
            { name: "VS Code", description: "Primary editor with Python, C/C++, PlatformIO, Astro, and Git extensions.", url: "https://code.visualstudio.com", docsUrl: "https://code.visualstudio.com/docs", badge: "Daily" },
            { name: "Pandas & Polars", description: "Fast dataframe manipulation, cleaning, and analytics pipelines.", url: "https://pandas.pydata.org", docsUrl: "https://pandas.pydata.org/docs/" },
            { name: "NumPy", description: "Vectorized N-dimensional arrays powering scientific Python and ML.", url: "https://numpy.org", docsUrl: "https://numpy.org/doc/stable/" },
            { name: "JupyterLab", description: "Interactive notebooks for exploratory analysis and research prototyping.", url: "https://jupyter.org", docsUrl: "https://jupyterlab.readthedocs.io/en/stable/" },
            { name: "Kaggle", description: "Datasets, free GPU notebooks, competitions, and hands-on ML community notebooks.", url: "https://www.kaggle.com", docsUrl: "https://www.kaggle.com/docs" },
            { name: "Google Colab", description: "Zero-setup cloud Jupyter notebooks with free GPU/TPU access for rapid ML experiments.", url: "https://colab.research.google.com", docsUrl: "https://research.google.com/colaboratory/faq.html" }
        ]
    }
];

export const bookmarks: BookmarkItem[] = [];
