export const cssStylesHeader = [
   
    `<nav style="background-color: var(--nav-bg); display: flex; justify-content: space-between; align-items: center; padding: 15px 30px; border-bottom: 1px solid var(--nav-border);">
        <h1 style="color: var(--nav-text); text-decoration: none; font-size: 24px; font-weight: bold; margin:0;">Brand</h1>
        <ul class="ulList" style="list-style: none; display: flex; margin: 0; padding: 0; align-items: center;">
            <li style="margin-left: 20px;"><a href="#home" style="color: var(--nav-text); text-decoration: none; font-size: 16px;">Home</a></li>
            <li style="margin-left: 20px;"><a href="#experience" style="color: var(--nav-text); text-decoration: none; font-size: 16px;">Experience</a></li>
            <li style="margin-left: 20px;"><a href="#project" style="color: var(--nav-text); text-decoration: none; font-size: 16px;">Project</a></li>
            <button onclick="toggleTheme()" style="background: none; border: 1px solid var(--nav-border); color: var(--nav-text); cursor: pointer; padding: 5px 10px; border-radius: 5px; margin-left: 20px;">⏾</button>
        </ul>
        <li style="list-style:none; margin-left: 20px;">
            <a class="linkTo" style="color: var(--nav-accent); text-decoration: none; font-size: 16px; font-weight: bold; margin:0;">Contact</a>
        </li>
    </nav>`,

   
    `<nav style="background-color: var(--nav-bg); opacity: 0.9; backdrop-filter: blur(10px); display: flex; justify-content: space-between; align-items: center; padding: 20px 40px; font-family: 'Inter', sans-serif; height: 70px; border-bottom: 1px solid var(--nav-border); box-shadow: 0 4px 30px var(--nav-shadow);">
        <h1 style="color: var(--nav-text); text-decoration: none; font-size: 22px; font-weight: 800; letter-spacing: -1px; text-transform: uppercase; margin:0;">
            Brand<span style="color: #6366f1;">.</span>
        </h1>
        <ul class="ulList" style="list-style: none; display: flex; margin: 0; padding: 0; align-items: center;">
            <li style="margin-left: 30px;"><a href="#home" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 15px; font-weight: 500;">Home</a></li>
            <li style="margin-left: 30px;"><a href="#experience" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 15px; font-weight: 500;">Experience</a></li>
            <li style="margin-left: 30px;"><a href="#project" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 15px; font-weight: 500;">Project</a></li>
            <li style="margin-left: 30px; cursor: pointer; color: var(--nav-text);" onclick="toggleTheme()">⏾</li>
        </ul>
        <li style="list-style:none; margin-left: 30px;">
            <a class="linkTo" style="background-color: #6366f1; color: white; text-decoration: none; font-size: 14px; font-weight: 600; padding: 10px 20px; border-radius: 50px; margin:0;">Contact</a>
        </li>
    </nav>`,

    
    `<nav style="background-color: var(--nav-bg); display: flex; justify-content: space-between; align-items: center; padding: 20px 50px; font-family: 'Segoe UI', sans-serif; height: 90px; box-shadow: 0 4px 30px var(--nav-shadow);">
        <h1 style="color: var(--nav-text); text-decoration: none; font-size: 26px; font-weight: 900; margin:0;">NEUI</h1>
        <ul class="ulList" style="list-style: none; display: flex; margin: 0; padding: 10px; background: var(--nav-bg); border-radius: 50px; border: 1px solid var(--nav-border); align-items: center;">
            <li style="margin: 0 5px;"><a href="#home" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 20px; display: block;">Home</a></li>
            <li style="margin: 0 5px;"><a href="#experience" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 20px; display: block;">Experience</a></li>
            <li style="margin: 0 5px;"><a href="#project" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 20px; display: block;">Project</a></li>
            <li onclick="toggleTheme()" style="cursor: pointer; padding: 0 15px; color: var(--nav-accent);">⏾</li>
        </ul>
        <li style="list-style:none;">
            <a class="linkTo" style="color: var(--nav-accent); border: 2px solid var(--nav-accent); text-decoration: none; font-size: 14px; font-weight: 800; padding: 10px 20px; border-radius: 40px; margin:0;">Contact Me</a>
        </li>
    </nav>`,

    
    `<nav style="background-color: var(--nav-bg); display: flex; justify-content: space-between; align-items: center; padding: 10px 30px; font-family: 'Courier New', monospace; border-bottom: 3px solid #ff0055; box-shadow: 0 0 15px #ff0055;">
        <h1 style="color: var(--nav-text); font-size: 28px; font-weight: bold; margin: 0; text-transform: uppercase; letter-spacing: 4px;">Brand</h1>
        <ul class="ulList" style="list-style: none; display: flex; margin: 0; padding: 0; align-items: center;">
            <li style="margin-left: 25px;"><a href="#home" style="color: var(--nav-accent); text-decoration: none; font-size: 14px; font-weight: bold;">[ Home ]</a></li>
            <li style="margin-left: 25px;"><a href="#experience" style="color: var(--nav-accent); text-decoration: none; font-size: 14px; font-weight: bold;">[ Experience ]</a></li>
            <li style="margin-left: 25px;"><a href="#project" style="color: var(--nav-accent); text-decoration: none; font-size: 14px; font-weight: bold;">[ Project ]</a></li>
            <li onclick="toggleTheme()" style="margin-left: 25px; color: #ff0055; cursor: pointer; font-weight: bold;">[ MODE ]</li>
        </ul>
        <li style="list-style: none; margin-left: 20px;">
            <a class="linkTo" style="color: #ff0055; font-size: 16px; border: 2px solid #ff0055; padding: 5px 15px; margin:0;">CONTACT</a>
        </li>
    </nav>`,

    
    `<nav style="background-color: var(--nav-bg); display: flex; justify-content: space-between; align-items: center; padding: 10px 60px; font-family: system-ui; height: 65px; border-bottom: 1px solid var(--nav-border);">
        <h1 style="color: var(--nav-text); font-size: 20px; font-weight: 600; margin: 0;">Studio Design</h1>
        <ul class="ulList" style="list-style: none; display: flex; margin: 0; padding: 0; align-items: center;">
            <li style="margin: 0 20px;"><a href="#home" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 14px;">Home</a></li>
            <li style="margin: 0 20px;"><a href="#experience" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 14px;">Experience</a></li>
            <li style="margin: 0 20px;"><a href="#project" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 14px;">Project</a></li>
            <li onclick="toggleTheme()" style="cursor: pointer; color: var(--nav-text-secondary); font-size: 18px; margin-left: 10px;">⏾</li>
        </ul>
        <a class="linkTo" style="list-style: none;"><h1 style="color: #ffffff; background-color: #0071e3; font-size: 13px; padding: 8px 18px; border-radius: 20px; margin:0;">Get Started</h1></a>
    </nav>`,

    
    `<nav style="background-color: var(--nav-bg); display: flex; justify-content: space-between; align-items: center; padding: 0 40px; font-family: 'Arial Black'; height: 80px; border-bottom: 5px solid var(--nav-text);">
        <h1 style="color: var(--nav-text); font-size: 32px; font-weight: 900; margin: 0;">RAW</h1>
        <ul class="ulList" style="list-style: none; display: flex; margin: 0; padding: 0; height: 100%;">
            <li style="display: flex; align-items: center; border-left: 2px solid var(--nav-text); padding: 0 25px;"><a href="#home" style="color: var(--nav-text); text-decoration: none; font-size: 14px; font-weight: 900;">Home</a></li>
            <li style="display: flex; align-items: center; border-left: 2px solid var(--nav-text); padding: 0 25px;"><a href="#experience" style="color: var(--nav-text); text-decoration: none; font-size: 14px; font-weight: 900;">Experience</a></li>
            <li style="display: flex; align-items: center; border-left: 2px solid var(--nav-text); padding: 0 25px;"><a href="#project" style="color: var(--nav-text); text-decoration: none; font-size: 14px; font-weight: 900;">Project</a></li>
            <li onclick="toggleTheme()" style="display: flex; align-items: center; border-left: 2px solid var(--nav-text); padding: 0 25px; cursor: pointer; color: var(--nav-text);">⏾</li>
        </ul>
        <a class="linkTo" style="list-style: none; text-decoration: none;"><h1 style="color: var(--nav-bg); background-color: var(--nav-text); font-size: 14px; padding: 10px 25px; margin:0;">CONNECT</h1></a>
    </nav>`,

    
    `<nav style="background-color: var(--nav-bg); display: flex; justify-content: space-between; align-items: center; padding: 0 50px; font-family: 'Times New Roman', serif; height: 100px; border-bottom: 1px solid var(--nav-border);">
        <h1 style="color: var(--nav-text); font-size: 28px; text-transform: uppercase; letter-spacing: 8px; margin:0;">Vogue</h1>
        <ul class="ulList" style="list-style: none; display: flex; margin: 0; padding: 0; align-items: center;">
            <li style="margin: 0 15px;"><a href="#home" style="color: var(--nav-text); opacity: 0.7; text-decoration: none; font-size: 11px; letter-spacing: 2px;">Home</a></li>
            <li style="margin: 0 15px;"><a href="#experience" style="color: var(--nav-text); opacity: 0.7; text-decoration: none; font-size: 11px; letter-spacing: 2px;">Experience</a></li>
            <li style="margin: 0 15px;"><a href="#project" style="color: var(--nav-text); opacity: 0.7; text-decoration: none; font-size: 11px; letter-spacing: 2px;">Project</a></li>
            <li onclick="toggleTheme()" style="margin-left: 15px; cursor: pointer; color: var(--nav-text); font-size: 14px; opacity: 0.6;">⏾</li>
        </ul>
        <a class="linkTo" style="list-style: none; text-decoration: none;"><h1 style="color: var(--nav-text); border: 1px solid var(--nav-text); font-size: 10px; padding: 12px 30px; margin:0;">INQUIRY</h1></a>
    </nav>`,

    
    `<nav style="background-color: var(--nav-bg); display: flex; justify-content: space-between; align-items: center; padding: 20px 40px; font-family: 'Inter', sans-serif; height: 100px; border-bottom: 1px solid var(--nav-border);">
        <h1 style="color: var(--nav-text); font-size: 32px; font-weight: 800; margin: 0; letter-spacing: -2px;">BRAND</h1>
        <ul class="ulList" style="list-style: none; display: flex; margin: 0; padding: 10px 25px; background-color: var(--nav-border); border-radius: 100px; align-items: center;">
            <li style="margin: 0 10px;"><a href="#home" style="color: var(--nav-text); text-decoration: none; font-size: 13px;">Home</a></li>
            <li style="margin: 0 10px;"><a href="#experience" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 13px;">Experience</a></li>
            <li style="margin: 0 10px;"><a href="#project" style="color: var(--nav-text-secondary); text-decoration: none; font-size: 13px;">Project</a></li>
            <li onclick="toggleTheme()" style="margin-left: 10px; cursor: pointer; background: var(--nav-bg); border-radius: 50%; width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; font-size: 12px; color: var(--nav-text);">⏾</li>
        </ul>
        <a class="linkTo" style="list-style: none; text-decoration: none;"><h1 style="color: var(--nav-bg); background-color: var(--nav-text); font-size: 12px; padding: 15px 25px; border-radius: 4px; margin:0;">START PROJECT</h1></a>
    </nav>`
];



export const cssHero = [
   // 1. The "Modern Split" (Text Left, Image Right)
    `<section style="background-color: var(--nav-bg); display: flex; align-items: center; min-height: 80vh; padding: 0 10%; font-family: 'Inter', sans-serif; gap: 50px;">
        <div style="flex: 1;">
            <h1 style="color: var(--hero-title); font-size: 56px; font-weight: 800; line-height: 1.1; margin-bottom: 20px;">
                Design that <br> speaks louder.
            </h1>
            <p style="color: var(--hero-sub); font-size: 18px; margin-bottom: 35px;">
                High-quality visual solutions for brands that want to stand out in the digital noise.
            </p>
            <a class="linkTo" style="background-color: var(--hero-btn-bg); color: var(--hero-btn-text); display: inline-block; font-size: 16px; padding: 15px 30px; border-radius: 4px; cursor: pointer; margin:0;">
                Start Project
            </a>
        </div>
        
        <div class="imgDiv" style="flex: 1; height: 500px; background-color: var(--hero-img-bg); border-radius: 20px; overflow: hidden; display: flex; align-items: center; justify-content: center; border: 2px dashed var(--nav-border);">
            <img alt="Hero Image" style="width: 100%; height: 100%; object-fit: cover; cursor: pointer;">
        </div>
    </section>`,

    // 2. The "Brutalist Image Box" (Sharp Borders)
    `<section style="background-color: var(--nav-bg); display: flex; font-family: 'Arial Black'; min-height: 70vh;">
        <div style="flex: 1.2; padding: 60px; display: flex; flex-direction: column; justify-content: center;">
            <h1 style="color: var(--hero-title); font-size: 70px; text-transform: uppercase; line-height: 0.9; margin:0;">
                CREATIVE<br>ENGINEER.
            </h1>
            <a class="linkTo" style="background-color: var(--nav-accent); color: var(--nav-accent-text); align-self: flex-start; font-size: 14px; padding: 10px 20px; margin-top: 30px;">
                AVAILABLE FOR HIRE
            </a>
        </div>
        
        <!-- Image Container -->
        <div class="imgDiv" style="flex: 1; height: 500px; background-color: var(--hero-img-bg); border-radius: 20px; overflow: hidden; display: flex; align-items: center; margin-top:100px ;justify-content: center; border: 2px dashed var(--nav-border);">
            <img alt="Hero Image" style="width: 100%; height: 100%; object-fit: cover; cursor: pointer;">
        </div>
    </section>`,
    
    `<section style="background-color: var(--nav-bg); display: flex; align-items: center; min-height: 80vh; padding: 0 10%; font-family: 'Inter', sans-serif; gap: 80px;">
        
        <div style="flex: 1.2;">
            <!-- Small label header -->
            <h1 style="color: var(--nav-accent); font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 15px;">
                Based in Casablanca
            </h1>
            
            <h1 style="color: var(--hero-title); font-size: 72px; font-weight: 900; line-height: 0.9; margin-bottom: 25px; letter-spacing: -3px; text-transform: uppercase;">
                Digital <br> Craftsmanship.
            </h1>
            
            <p style="color: var(--hero-sub); font-size: 16px; margin-bottom: 40px; line-height: 1.8; border-left: 3px solid var(--nav-accent); padding-left: 20px; max-width: 450px;">
                Merging technical excellence with creative intuition to build software that defines the future of the web.
            </p>
            
            <!-- Sharp Button Style -->
            <a class="linkTo" style="background-color: var(--hero-btn-bg); color: var(--hero-btn-text); display: inline-block; font-size: 13px; font-weight: 800; padding: 18px 40px; cursor: pointer; margin:0; text-transform: uppercase; letter-spacing: 2px; border: 1px solid var(--hero-btn-bg); transition: 0.3s;">
                Explore Archive
            </a>
        </div>
        
        <div class="imgDiv" style="flex: 0.8; height: 550px; background-color: var(--hero-img-bg); border-radius: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; border: 1px solid var(--nav-border); position: relative;">
            <!-- A subtle overlay to make the image look more "designed" -->
            <div style="position: absolute; inset: 0; border: 20px solid var(--nav-bg); pointer-events: none;"></div>
            
            <img alt="Hero Image" style="width: 100%; height: 100%; object-fit: cover; cursor: pointer; filter: grayscale(100%) contrast(110%);">
            
            <!-- Small caption box -->
            <div style="position: absolute; bottom: 40px; left: -20px; background: var(--nav-accent); color: var(--nav-accent-text); padding: 10px 20px; font-weight: 900; font-size: 12px; transform: rotate(-90deg);">
                EST. 2026
            </div>
        </div>

    </section>`,
    `<section style="background-color: var(--nav-bg); display: flex; align-items: center; min-height: 85vh; padding: 0 10%; font-family: 'Inter', sans-serif; gap: 60px;">
        
        <div style="flex: 1;">
            <!-- Badge -->
            <h1 style="display: inline-block; background-color: var(--nav-border); color: var(--hero-title); font-size: 12px; font-weight: 600; padding: 6px 15px; border-radius: 100px; margin-bottom: 25px; letter-spacing: 1px; text-transform: uppercase;">
                New Project: CachyOS Config
            </h1>
            
            <h1 style="color: var(--hero-title); font-size: 60px; font-weight: 800; line-height: 1.1; margin-bottom: 25px; letter-spacing: -2px;">
                Full-stack <br> logic meets <br> clean design.
            </h1>
            
            <p style="color: var(--hero-sub); font-size: 18px; margin-bottom: 40px; line-height: 1.6; max-width: 480px;">
                Developing high-performance applications with React, Supabase, and a passion for system optimization.
            </p>
            
            <div style="display: flex; align-items: center; gap: 20px;">
                <a class="linkTo" style="background-color: var(--hero-btn-bg); color: var(--hero-btn-text); font-size: 15px; font-weight: 600; padding: 14px 28px; border-radius: 12px; cursor: pointer; margin:0; box-shadow: 0 10px 20px var(--nav-shadow);">
                    View Projects
                </a>
                <a class="linkTo" style="color: var(--hero-title); font-size: 15px; font-weight: 600; cursor: pointer; margin:0; border-bottom: 2px solid var(--nav-accent);">
                    Read Blog
                </a>
            </div>
        </div>
        
        <!-- The Bento Image Card -->
        <div class="imgDiv" style="flex: 1; height: 500px; background-color: var(--hero-img-bg); border-radius: 32px; overflow: hidden; display: flex; align-items: center; justify-content: center; border: 1px solid var(--nav-border); padding: 15px; box-shadow: 0 20px 40px var(--nav-shadow);">
            <img src="https://via.placeholder.com/600x800" alt="Hero Image" style="width: 100%; height: 100%; object-fit: cover; border-radius: 20px; cursor: pointer;">
        </div>

    </section>`,`<section style="background-color: var(--nav-bg); display: flex; align-items: center; min-height: 90vh; padding: 0 10%; font-family: 'Inter', sans-serif; gap: 40px;">
    <div style="flex: 1.3; position: relative; z-index: 2;">
        <h1 style="color: var(--hero-title); font-size: 85px; font-weight: 900; line-height: 0.85; margin-bottom: 30px; letter-spacing: -5px; text-transform: uppercase;">
            Bold <br> Ideas <br> <span style="color: var(--nav-accent);">Daily.</span>
        </h1>
        <p style="color: var(--hero-sub); font-size: 20px; margin-bottom: 40px; max-width: 400px; font-weight: 300;">
            Pushing the boundaries of digital interaction through clean code and sharp aesthetics.
        </p>
        <a class="linkTo" style="background-color: var(--hero-btn-bg); color: var(--hero-btn-text); display: inline-block; font-size: 14px; font-weight: 700; padding: 20px 40px; border-radius: 0px; cursor: pointer; margin:0; text-transform: uppercase; letter-spacing: 2px;">
            View Archive
        </a>
    </div>
    
    <div class="imgDiv" style="flex: 0.7; height: 600px; background-color: var(--hero-img-bg); border-radius: 0px; overflow: hidden; display: flex; align-items: center; justify-content: center; border: 1px solid var(--nav-border); box-shadow: -30px 30px 0px var(--nav-accent);">
        <img src="https://via.placeholder.com/600x800" alt="Hero Image" style="width: 100%; height: 100%; object-fit: cover; cursor: pointer;">
    </div>
</section>`,`<section style="background-color: var(--nav-bg); display: flex; align-items: center; min-height: 80vh; padding: 0 10%; font-family: 'Inter', sans-serif; gap: 100px;">
    <div style="flex: 1;">
        <h1 style="color: var(--hero-title); font-size: 52px; font-weight: 800; line-height: 1.2; margin-bottom: 20px; letter-spacing: -1px;">
            Crafting digital <br> products that <br> people love.
        </h1>
        <p style="color: var(--hero-sub); font-size: 18px; margin-bottom: 35px; line-height: 1.6;">
            I specialize in React development and UI/UX design, helping businesses scale their vision.
        </p>
        <div style="display: flex; gap: 20px;">
            <a class="linkTo" style="background-color: var(--nav-accent); color: var(--nav-accent-text); display: inline-block; font-size: 16px; font-weight: 600; padding: 15px 35px; border-radius: 50px; cursor: pointer; margin:0;">
                Get in Touch
            </a>
        </div>
    </div>
    
    <div class="imgDiv" style="flex: 1; height: 450px; background-color: var(--hero-img-bg); border-radius: 250px; overflow: hidden; display: flex; align-items: center; justify-content: center; border: 8px solid var(--nav-border);">
        <img src="https://via.placeholder.com/600x800" alt="Hero Image" style="width: 100%; height: 100%; object-fit: cover; cursor: pointer;">
    </div>
</section>`,`<section style="background-color: var(--nav-bg); display: flex; align-items: center; min-height: 80vh; padding: 0 10%; font-family: 'Courier New', Courier, monospace; gap: 0px; border-bottom: 1px solid var(--nav-border);">
    <div style="flex: 1; border-right: 1px solid var(--nav-border); padding: 60px 40px 60px 0;">
        <h1 style="color: var(--hero-title); font-size: 45px; font-weight: 400; line-height: 1; margin-bottom: 25px; text-transform: uppercase;">
            System. <br> Architect. <br> Designer.
        </h1>
        <p style="color: var(--hero-sub); font-size: 14px; margin-bottom: 35px; font-family: 'Inter', sans-serif;">
            Optimization-focused development with a deep understanding of hardware limitations and software efficiency.
        </p>
        <a class="linkTo" style="border: 1px solid var(--hero-title); color: var(--hero-title); display: inline-block; font-size: 13px; padding: 12px 25px; cursor: pointer; margin:0;">
            RUN_DIAGNOSTICS
        </a>
    </div>
    
    <div class="imgDiv" style="flex: 1; height: 100%; min-height: 500px; background-color: var(--hero-img-bg); overflow: hidden; display: flex; align-items: center; justify-content: center; padding: 40px;">
        <img src="https://via.placeholder.com/600x800" alt="Hero Image" style="width: 100%; height: 400px; object-fit: cover; cursor: pointer; border: 1px solid var(--hero-title); padding: 10px; background: var(--nav-bg);">
    </div>
</section>`,`<section style="background-color: var(--nav-bg); display: flex; align-items: center; min-height: 85vh; padding: 0 10%; font-family: 'Inter', sans-serif; gap: 60px;">
    <div style="flex: 1.1;">
        <h1 style="color: var(--hero-title); font-size: 64px; font-weight: 800; line-height: 1.1; margin-bottom: 20px; letter-spacing: -2px;">
            Simple logic. <br> <span style="opacity: 0.5;">Complex results.</span>
        </h1>
        <p style="color: var(--hero-sub); font-size: 18px; margin-bottom: 40px; line-height: 1.7; max-width: 500px;">
            Full-stack engineer specializing in building high-performance web applications and sleek user interfaces.
        </p>
        <div style="display: flex; align-items: center; gap: 30px;">
            <a class="linkTo" style="background-color: var(--hero-btn-bg); color: var(--hero-btn-text); font-size: 15px; padding: 15px 30px; border-radius: 12px; cursor: pointer; margin:0;">
                Start Project
            </a>
            <a class="linkTo" style="color: var(--hero-title); font-size: 15px; font-weight: 700; cursor: pointer; margin:0; text-decoration: underline;">
                View CV
            </a>
        </div>
    </div>
    
    <div class="imgDiv" style="flex: 0.9; height: 500px; background-color: var(--hero-img-bg); border-radius: 40px; display: flex; align-items: center; justify-content: center; position: relative; border: 1px solid var(--nav-border);">
        <img src="https://via.placeholder.com/600x800" alt="Hero Image" style="width: 80%; height: 80%; object-fit: cover; border-radius: 30px; cursor: pointer; box-shadow: 0 30px 60px rgba(0,0,0,0.2); transform: rotate(3deg);">
    </div>
</section>`
]




export const cssExperience = [
    `<section style="background-color: var(--nav-bg); padding: 100px 10%; font-family: 'Inter', sans-serif;">
        <div style="display: flex; align-items: flex-end; justify-content: space-between; margin-bottom: 60px; border-bottom: 1px solid var(--nav-border); padding-bottom: 20px;">
                <h2 style="color: var(--hero-title); font-size: 42px; font-weight: 800; margin: 0; letter-spacing: -1.5px;">Relevant Experience</h2>
                <button class="addBtn" style="border : 0 ; position : static ; border-radius: 20px; width: 25px; padding : 5px;margin-left:20%;" onclick="addExperinece(0)">+</button>
                <p style="color: var(--nav-accent); font-weight: 600; font-size: 14px; text-transform: uppercase; margin: 0; letter-spacing: 1px;">Selected Works 2024-2026</p>
            </div>
        <div class="experienceCard" style="max-width: 900px; margin: 0 auto;">
            

            <!-- Experience Item -->
            <div style="display: flex; gap: 40px; padding: 40px; border-radius: 24px; transition: 0.4s; cursor: pointer; margin-bottom: 20px; position: relative; overflow: hidden; background: linear-gradient(145deg, var(--nav-bg), var(--nav-shadow)); border: 1px solid var(--nav-border);">
                
                <div style="flex: 0.3;">
                    <h4 style="color: var(--hero-title); font-size: 18px; font-weight: 700; margin-bottom: 5px;">Lead Developer</h4>
                    <p style="color: var(--nav-accent); font-size: 14px; font-weight: 500; margin: 0;">E-commerce Solutions</p>
                    <p style="color: var(--nav-text-secondary); font-size: 12px; margin-top: 15px; opacity: 0.7;">MAY 2025 — PRESENT</p>
                </div>

                <div style="flex: 0.7; border-left: 1px solid var(--nav-border); padding-left: 40px;">
                    <p style="color: var(--hero-sub); font-size: 16px; line-height: 1.7; margin-bottom: 20px;">
                        Currently leading the development of a custom garment e-commerce engine. Focused on **Full-stack performance** and high-conversion UI patterns.
                    </p>
                    <div style="display: flex; gap: 10px;">
                        <span style="background: var(--nav-bg); color: var(--hero-title); padding: 5px 12px; border-radius: 8px; font-size: 11px; font-weight: 600; border: 1px solid var(--nav-border);">REACT</span>
                        <span style="background: var(--nav-bg); color: var(--hero-title); padding: 5px 12px; border-radius: 8px; font-size: 11px; font-weight: 600; border: 1px solid var(--nav-border);">SUPABASE</span>
                        <span style="background: var(--nav-bg); color: var(--hero-title); padding: 5px 12px; border-radius: 8px; font-size: 11px; font-weight: 600; border: 1px solid var(--nav-border);">NODE.JS</span>
                    </div>
                </div>
            </div>

            <!-- Experience Item 2 (System Focus) -->
            <div class="expCard2" style="border: 1px solid var(--nav-border);display: flex; gap: 40px; padding: 40px; border-radius: 24px; transition: 0.4s; cursor: pointer; hover: border-color: var(--nav-border); ">
                <div style="flex: 0.3;">
                    <h4 style="color: var(--hero-title); font-size: 18px; font-weight: 700; margin-bottom: 5px;">Linux Architect</h4>
                    <p style="color: var(--nav-accent); font-size: 14px; font-weight: 500; margin: 0;">System Optimization</p>
                    <p style="color: var(--nav-text-secondary); font-size: 12px; margin-top: 15px; opacity: 0.7;">JAN 2025 — APRIL 2025</p>
                </div>

                <div style="flex: 0.7; border-left: 1px solid var(--nav-border); padding-left: 40px;">
                    <p style="color: var(--hero-sub); font-size: 16px; line-height: 1.7; margin-bottom: 20px;">
                        Optimized specialized **CachyOS** environments for hardware-constrained systems. Implemented custom Hyprland and i3wm configs for peak workflow efficiency.
                    </p>
                    <div style="display: flex; gap: 10px;">
                        <span style="background: var(--nav-bg); color: var(--hero-title); padding: 5px 12px; border-radius: 8px; font-size: 11px; font-weight: 600; border: 1px solid var(--nav-border);">ARCH</span>
                        <span style="background: var(--nav-bg); color: var(--hero-title); padding: 5px 12px; border-radius: 8px; font-size: 11px; font-weight: 600; border: 1px solid var(--nav-border);">BASH</span>
                        <span style="background: var(--nav-bg); color: var(--hero-title); padding: 5px 12px; border-radius: 8px; font-size: 11px; font-weight: 600; border: 1px solid var(--nav-border);">HARDWARE</span>
                    </div>
                </div>
            </div>

        </div>
    </section>`,
    `<section style="background-color: var(--nav-bg); padding: 80px 10%; font-family: 'Inter', sans-serif;">
    <button class="addBtn" style="border : 0 ; position : static ; border-radius: 20px; width: 25px; padding : 5px;margin-left:20%;" onclick="addExperinece(1)">+</button>
    <h2 style="color: var(--hero-title); font-size: 32px; font-weight: 800; margin-bottom: 50px; text-transform: uppercase; letter-spacing: 2px;">
        Work History
    </h2>
    

    <div class="experienceCard" style="border-left: 2px solid var(--nav-border); padding-left: 30px; margin-left: 10px;">
        <!-- Experience Item -->
        <div  style="position: relative; margin-bottom: 60px;">
            <div class="expCard1" style="position: absolute; left: -41px; top: 0; width: 20px; height: 20px; background: var(--nav-accent); border-radius: 50%; border: 4px solid var(--nav-bg);"></div>
            <span style="color: var(--nav-accent); font-weight: 700; font-size: 14px; text-transform: uppercase;">2025 — Present</span>
            <h3 style="color: var(--hero-title); font-size: 24px; margin: 10px 0 5px 0;">Full-Stack Developer</h3>
            <h4 style="color: var(--nav-text-secondary); font-size: 16px; margin-bottom: 15px; font-weight: 500;">Freelance / E-commerce Projects</h4>
            <p style="color: var(--hero-sub); line-height: 1.6; max-width: 600px;">
                Architected clothing e-commerce platforms using React and Supabase. Optimized database queries and implemented Google OAuth flows for seamless user authentication.
            </p>
        </div>

        <!-- Experience Item 2 -->
        <div  style="position: relative; margin-bottom: 20px;">
            <div class="expCard" style="position: absolute; left: -41px; top: 0; width: 20px; height: 20px; background: var(--nav-border); border-radius: 50%; border: 4px solid var(--nav-bg);"></div>
            <span style="color: var(--nav-text-secondary); font-weight: 700; font-size: 14px; text-transform: uppercase;">2024 — 2025</span>
            <h3 style="color: var(--hero-title); font-size: 24px; margin: 10px 0 5px 0;">System Optimization Lead</h3>
            <h4 style="color: var(--nav-text-secondary); font-size: 16px; margin-bottom: 15px; font-weight: 500;">Hardware Labs</h4>
            <p style="color: var(--hero-sub); line-height: 1.6; max-width: 600px;">
                Managed hardware stabilization for SFF systems. Developed custom Arch Linux configurations and underclocking profiles to maximize performance per watt.
            </p>
        </div>
        
    </div>
</section>`,// The "Numbered Progress" Experience Design
`<section style="background-color: var(--nav-bg); padding: 100px 10%; font-family: 'Inter', sans-serif;">
     <div style="margin-bottom: 80px;">
            <button class="addBtn" style="border : 0 ; position : static ; border-radius: 20px; width: 25px; padding : 5px;margin-left:20%;" onclick="addExperinece(2)">+</button>
            <h2 style="color: var(--hero-title); font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; color: var(--nav-accent); margin-bottom: 10px;">
                03 / Experience
            </h2>
            <h1 style="color: var(--hero-title); font-size: 48px; font-weight: 800; letter-spacing: -2px; margin: 0;">
                Professional <br> Milestones.
            </h1>
           
        </div>
    <div class="experienceCard" style="max-width: 1100px; margin: 0 auto;">
        

        <!-- Experience Row -->
        <div style="display: flex; border-top: 1px solid var(--nav-border); padding: 40px 0; gap: 40px;">
            <div style="flex: 0.1;">
                <span style="color: var(--nav-border); font-size: 40px; font-weight: 900; font-family: 'Arial Black'; line-height: 1;">01</span>
            </div>
            
            <div style="flex: 0.4;">
                <h3 style="color: var(--hero-title); font-size: 22px; font-weight: 700; margin: 0;">E-commerce Engineer</h3>
                <p style="color: var(--nav-text-secondary); font-size: 14px; margin-top: 5px;">React • Supabase • Node.js</p>
            </div>

            <div style="flex: 0.5;">
                <p style="color: var(--hero-sub); font-size: 16px; line-height: 1.6; margin: 0;">
                    Leading the architecture of high-performance garment platforms. Focusing on seamless state management and optimized checkout flows.
                </p>
                <p style="color: var(--nav-text-secondary); font-size: 12px; margin-top: 20px; font-weight: 700; text-transform: uppercase;">
                    Mar 2025 — Present
                </p>
            </div>
        </div>

        <!-- Experience Row 2 -->
        <div class="expCard2" style="display: flex; border-top: 1px solid var(--nav-border); padding: 40px 0; gap: 40px;">
            <div  style="flex: 0.1;">
                <span style="color: var(--nav-border); font-size: 40px; font-weight: 900; font-family: 'Arial Black'; line-height: 1;">02</span>
            </div>
            
            <div style="flex: 0.4;">
                <h3 style="color: var(--hero-title); font-size: 22px; font-weight: 700; margin: 0;">System Performance</h3>
                <p style="color: var(--nav-text-secondary); font-size: 14px; margin-top: 5px;">Linux Kernel • SFF Hardware</p>
            </div>

            <div style="flex: 0.5;">
                <p style="color: var(--hero-sub); font-size: 16px; line-height: 1.6; margin: 0;">
                    Developing custom Arch-based environments for power-limited systems. Specialized in GPU voltage curve optimization and tiling window management.
                </p>
                <p style="color: var(--nav-text-secondary); font-size: 12px; margin-top: 20px; font-weight: 700; text-transform: uppercase;">
                    Jan 2025 — Mar 2025
                </p>
            </div>
        </div>

    </div>
</section>`
]



export const cssProjects = [

    `<section>
        <h2 style="color: var(--hero-title); font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 50px;">Featured Work</h2>
        <button class="addBtn" style="border : 0 ; position : static ; border-radius: 20px; width: 25px; padding : 5px;" onclick="addProject(0)">+</button>
        <div style="background-color: var(--nav-bg); font-family: 'Inter', sans-serif">
            <div class="expCard2"  style="display: flex; align-items: center; gap: 0; position: relative; margin-bottom: 100px;">
                <!-- Project Image -->
                <div class="imgDiv" style="flex: 1.2; height: 500px; background-color: var(--hero-img-bg); border-radius: 20px; overflow: hidden; border: 1px solid var(--nav-border); box-shadow: 0 20px 40px var(--nav-shadow); display: flex; align-items: center; justify-content: center;">
                    <img alt="Project Screenshot" style="width: 100%; height: 100%; object-fit: cover; cursor: pointer;">
                </div>

                <!-- Project Info Card -->
                <div  style="flex: 0.8; background-color: var(--nav-bg); border: 1px solid var(--nav-border); padding: 50px; margin-left: -100px; position: relative; z-index: 2; border-radius: 12px; box-shadow: 20px 20px 60px var(--nav-shadow);">
                    <h3 style="color: var(--hero-title); font-size: 28px; font-weight: 800; margin-bottom: 15px;">E-Commerce Garment Store</h3>
                    <p style="color: var(--hero-sub); line-height: 1.6; margin-bottom: 25px;">
                        A full-stack clothing platform featuring Google OAuth, dynamic filtering, and a custom checkout flow built with React and Supabase.
                    </p>
                    <div style="display: flex; gap: 10px; margin-bottom: 30px; flex-wrap: wrap;">
                        <span style="color: var(--nav-accent); font-size: 12px; font-weight: 700; font-family: monospace;">#React</span>
                        <span style="color: var(--nav-accent); font-size: 12px; font-weight: 700; font-family: monospace;">#Node.js</span>
                        <span style="color: var(--nav-accent); font-size: 12px; font-weight: 700; font-family: monospace;">#Supabase</span>
                    </div>
                    <a class="linkTo" target="_blank" style="background-color: var(--hero-btn-bg); color: var(--hero-btn-text); display: inline-block; font-size: 14px; padding: 12px 25px; border-radius: 4px; cursor: pointer; margin:0;">
                        View Case Study
                    </a>
                </div>
            </div>
        </div>
    </section>`,
    
    `<section>
        <h2 style="color: var(--hero-title); font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 50px;">Featured Work</h2>
        <button class="addBtn" style="border : 0 ; position : static ; border-radius: 20px; width: 25px; padding : 5px;" onclick="addProject(1)">+</button>
        <div class="expCard2" style="background-color: var(--nav-bg); padding: 80px 10%; font-family: 'Inter', sans-serif;width:500px">
            <div  style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px;">
                
                <!-- Project Card -->
                <div style="border: 1px solid var(--nav-border); border-radius: 24px; overflow: hidden; background: var(--nav-bg); transition: 0.3s;" onmouseover="this.style.borderColor='var(--nav-accent)'" onmouseout="this.style.borderColor='var(--nav-border)'">
                    <div class="imgDiv" style="height: 200px; background-color: var(--hero-img-bg); border-bottom: 1px solid var(--nav-border);">
                        <img src="https://via.placeholder.com/400x300" style="width: 100%; height: 100%; object-fit: cover;">
                    </div>
                    <div style="padding: 25px;">
                        <h3 style="color: var(--hero-title); font-size: 20px; margin-bottom: 10px;">CachyOS Dotfiles</h3>
                        <p style="color: var(--hero-sub); font-size: 14px; line-height: 1.5; margin-bottom: 20px;">
                            Custom Hyprland and Waybar configurations optimized for SFF workstations.
                        </p>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="color: var(--nav-text-secondary); font-size: 12px; font-weight: 600;">System Config</span>
                            <a class="linkTo" style="color: var(--nav-accent); font-size: 18px; cursor: pointer;">→</a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </section>`,`
    <section style="background-color: var(--nav-bg); padding: 80px 10%; font-family: 'Inter', sans-serif;">
        <h2 style="color: var(--hero-title); font-size: 14px; font-weight: 700; text-transform: uppercase; letter-spacing: 3px; margin-bottom: 50px;">Featured Work</h2>
        <button class="addBtn" style="border : 0 ; position : static ; border-radius: 20px; width: 25px; padding : 5px;margin-bottom:10px;" onclick="addProject(2)">+</button>
        <div style="border-top: 1px solid var(--nav-border);">
            <!-- Project Row -->
            <div class="expCard" style="display: flex; align-items: center; justify-content: space-between; padding: 40px 0; border-bottom: 1px solid var(--nav-border);gap:10px; transition: 0.3s; cursor: pointer;" onmouseover="this.style.paddingLeft='20px'" onmouseout="this.style.paddingLeft='0'">
                <div style="display: flex; align-items: center; gap: 40px;">
                    <span style="color: var(--nav-text-secondary); font-family: monospace; font-size: 14px;">01</span>
                    <h3 style="color: var(--hero-title); font-size: 24px; font-weight: 700; margin: 0;">Portfolio Engine</h3>
                </div>
                <div style="display: flex; gap: 50px; align-items: center;">
                    <p style="color: var(--hero-sub); font-size: 16px; margin: 0;">Web Tool</p>
                    <p style="color: var(--nav-text-secondary); font-size: 14px; margin: 0; font-family: monospace;">2026</p>
                    <a class="linkTo" style="color: var(--nav-accent); font-weight: 800;">[ VIEW ]</a class="linkTo">
                </div>
            </div>
        </div>
    </section>`
]


export const cssFooter = [
    `<footer style="background-color: var(--nav-bg); border-top: 1px solid var(--nav-border); padding: 80px 10% 40px 10%; font-family: 'Inter', sans-serif;width:80%">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 60px; gap: 40px;">
            <div style="flex: 1.5;">
                <h2 style="color: var(--hero-title); font-size: 24px; font-weight: 800; margin-bottom: 20px;">Let's build <br> something great.</h2>
                <p style="color: var(--hero-sub); max-width: 300px; line-height: 1.6;">Available for freelance opportunities and full-stack engineering roles.</p>
            </div>
            
            <div style="flex: 1; display: flex; justify-content: space-around;">
                <div>
                    <h4 style="color: var(--hero-title); font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px;">Navigation</h4>
                    <ul style="list-style: none; padding: 0; color: var(--hero-sub); font-size: 14px; line-height: 2;display:flex;flex-direction:column">
                        <a style="cursor: pointer;">Home</a>
                        <a style="cursor: pointer;">Projects</a>
                        <a style="cursor: pointer;">Experience</a>
                    </ul>
                </div>
                <div>
                    <h4 style="color: var(--hero-title); font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px;">Connect</h4>
                    <ul style="list-style: none; padding: 0; color: var(--hero-sub); font-size: 14px; line-height: 2;display:flex;flex-direction:column">
                        <a class="linkTo" style="cursor: pointer;">GitHub</a>
                        <a class="linkTo" style="cursor: pointer;">LinkedIn</a>
                        <a class="linkTo" style="cursor: pointer;">Twitter</a>
                    </ul>
                </div>
            </div>
        </div>

        <div style="border-top: 1px solid var(--nav-border); padding-top: 30px; display: flex; justify-content: space-between; align-items: center;">
            <p style="color: var(--nav-text-secondary); font-size: 12px;">© 2026 Portfolio. Built with React & Supabase.</p>
            <p style="color: var(--nav-text-secondary); font-size: 12px; font-family: monospace;">STATUS: STABLE_BUILD_V2</p>
        </div>
    </footer>`,`<footer style="background-color: var(--nav-bg); padding: 100px 10% 50px 10%; text-align: center; font-family: 'Inter', sans-serif;">
        <h1 style="color: var(--hero-title); font-size: 40px; font-weight: 800; letter-spacing: -2px; margin-bottom: 30px;">Get in touch.</h1>
        <h1 style="color: var(--nav-accent); font-size: 24px; font-weight: 400; text-decoration: underline; cursor: pointer; margin-bottom: 60px;">hello@yourdomain.com</h1>
        
        <div style="display: flex; justify-content: center; gap: 30px; margin-bottom: 40px;">
            <span style="color: var(--hero-sub); font-size: 14px; cursor: pointer; font-weight: 600;">GH</span>
            <span style="color: var(--hero-sub); font-size: 14px; cursor: pointer; font-weight: 600;">LI</span>
            <span style="color: var(--hero-sub); font-size: 14px; cursor: pointer; font-weight: 600;">IG</span>
        </div>
        
        <p style="color: var(--nav-text-secondary); font-size: 11px; text-transform: uppercase; letter-spacing: 2px;">Designed & Developed in Morocco</p>
    </footer>`,`
    <footer style="background-color: var(--hero-btn-bg); color: var(--hero-btn-text); padding: 80px 10% 40px 10%; font-family: 'Inter', sans-serif;width:80%">
        <h1 style="font-size: 12vw; font-weight: 900; line-height: 0.8; margin: 0; text-transform: uppercase; letter-spacing: -5px; opacity: 0.1; position: absolute; left: 0; pointer-events: none;">SAY HELLO</h1>
        
        <div style="position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: flex-end;">
            <div>
                <h2 style="font-size: 32px; font-weight: 800; margin-bottom: 10px;">Ready to talk?</h2>
                <p style="opacity: 0.7; margin-bottom: 30px;">Currently accepting new projects for Summer 2026.</p>
                <a class="linkTo" style="background-color: var(--nav-accent); color: var(--nav-accent-text); display: inline-block; padding: 15px 35px; border-radius: 0; font-size: 14px; font-weight: 800; cursor: pointer; text-transform: uppercase;">Contact Me</a>
            </div>
            
            <div style="text-align: right;">
                <p style="font-family: monospace; font-size: 12px; margin-bottom: 5px;">TIMEZONE: GMT+1</p>
                <p style="font-family: monospace; font-size: 12px;">LOCAL_TIME: 13:09</p>
            </div>
        </div>
    </footer>`,
    `<footer style="background-color: var(--nav-bg); padding: 40px 10%; font-family: 'Inter', sans-serif;width:80%">
        <div style="display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 20px;">
            <div style="border: 1px solid var(--nav-border); padding: 30px; border-radius: 20px; background: var(--nav-shadow);">
                <h3 style="color: var(--hero-title); margin-top: 0;">Code & Consistency</h3>
                <p style="color: var(--hero-sub); font-size: 14px;">Bridging the gap between hardware efficiency and user-centric software design.</p>
            </div>
            
            <div style="border: 1px solid var(--nav-border); padding: 30px; border-radius: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; cursor: pointer;">
                <a class="linkTo" style="color: var(--nav-accent); font-size: 24px;">GitHub</a>
            </div>
            
            <div style="border: 1px solid var(--nav-border); padding: 30px; border-radius: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; cursor: pointer;">
                <a class="linkTo" style="color: var(--hero-title); font-size: 24px;">CV</a>
            </div>
        </div>
    </footer>`,
    `<footer style="background-color: var(--nav-bg); padding: 40px 10%; font-family: 'Inter', sans-serif; border-top: 1px solid var(--nav-border);width:80%">
        <div style="display: flex; justify-content: space-between; align-items: center;gap:10px">
            <div style="display: flex; align-items: center; gap: 15px;">
                <div style="width: 10px; height: 10px; background: var(--nav-accent); border-radius: 50%;"></div>
                <p style="color: var(--hero-title); font-weight: 700; margin: 0; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Open for collaborations</p>
            </div>
            
            <div style="display: flex; gap: 40px;">
                <a class="linkTo" style="color: var(--hero-sub); font-size: 13px; text-decoration: none; font-weight: 500; cursor: pointer;">GITHUB</a>
                <a class="linkTo" style="color: var(--hero-sub); font-size: 13px; text-decoration: none; font-weight: 500; cursor: pointer;">LINKEDIN</a>
                <a class="linkTo" style="color: var(--hero-sub); font-size: 13px; text-decoration: none; font-weight: 500; cursor: pointer;">RESUME</a>
            </div>

            <p style="color: var(--nav-text-secondary); font-size: 13px; margin: 0;">© 2026 — Meknès, MA</p>
        </div>
    </footer>`,`<footer style="background-color: var(--nav-bg); padding: 60px 10%; font-family: 'Courier New', Courier, monospace; border-top: 2px dashed var(--nav-border);">
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-bottom: 40px;">
        <div style="border: 1px solid var(--nav-border); padding: 20px;">
            <p style="color: var(--nav-accent); margin: 0 0 10px 0; font-size: 12px;">[ CORE_SKILLS ]</p>
            <p style="color: var(--hero-sub); font-size: 13px; margin: 0;">Java, React, Supabase, Linux_Kernel_Optimization</p>
        </div>
        <div style="border: 1px solid var(--nav-border); padding: 20px;">
            <p style="color: var(--nav-accent); margin: 0 0 10px 0; font-size: 12px;">[ SYSTEM_STATUS ]</p>
            <p style="color: var(--hero-sub); font-size: 13px; margin: 0;">Stable Build v2.4.1 | Uptime: 99.9%</p>
        </div>
        <div style="border: 1px solid var(--nav-border); padding: 20px;">
            <p style="color: var(--nav-accent); margin: 0 0 10px 0; font-size: 12px;">[ ENV_LOC ]</p>
            <p style="color: var(--hero-sub); font-size: 13px; margin: 0;">33.89° N, 5.54° W (Morocco)</p>
        </div>
    </div>
    <p style="color: var(--nav-text-secondary); font-size: 11px; text-align: center; opacity: 0.5;">EOF — END OF FILE</p>
</footer>`,`<footer style="background-color: var(--nav-bg); padding: 80px 10% 40px 10%; font-family: 'Inter', sans-serif;width:80%">
    <div style="display: flex; flex-direction: column; align-items: center; text-align: center;">
        <h2 style="color: var(--hero-title); font-size: 48px; font-weight: 300; margin-bottom: 40px; font-style: italic;">Let's start the next <span style="font-weight: 800; font-style: normal; color: var(--nav-accent);">chapter.</span></h2>
        
        <div style="width: 100%; height: 1px; background: linear-gradient(to right, transparent, var(--nav-border), transparent); margin-bottom: 40px;"></div>
        
        <div style="display: flex; gap: 60px; margin-bottom: 50px;">
            <div style="text-align: left;">
                <p style="color: var(--nav-text-secondary); font-size: 10px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 10px;">Email Me</p>
                <p style="color: var(--hero-title); font-weight: 700; cursor: pointer;">contact@dev.ma</p>
            </div>
            <div style="text-align: left;">
                <p style="color: var(--nav-text-secondary); font-size: 10px; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 10px;">Follow</p>
                <p style="color: var(--hero-title); font-weight: 700; cursor: pointer;">@yourhandle</p>
            </div>
        </div>
        
        <p style="color: var(--nav-text-secondary); font-size: 12px; opacity: 0.6;">Handcrafted with passion and performance in mind.</p>
    </div>
</footer>`,
`<footer style="background-color: var(--nav-bg); padding: 80px 10%; font-family: 'Inter', sans-serif; display: flex; justify-content: space-between; border-top: 1px solid var(--nav-border);width:80%">
    <div style="flex: 1;">
        <h3 style="color: var(--hero-title); font-size: 32px; font-weight: 800; margin-bottom: 20px;">Ready to push <br> to production?</h3>
        <p style="color: var(--hero-sub); font-size: 16px; max-width: 350px; line-height: 1.6; margin-bottom: 30px;">
            Whether it's a Java backend or a React frontend, I'm ready to dive in.
        </p>
        <a class="linkTo" style="color: var(--nav-accent); font-weight: 800; cursor: pointer; display: flex; align-items: center; gap: 10px;">
            SAY HELLO <span>→</span>
        </a>
    </div>
    
    <div style="flex: 0.5; display: flex; justify-content: flex-end; gap: 80px;">
        <div style="display: flex; flex-direction: column; gap: 15px;">
            <p style="color: var(--hero-title); font-weight: 700; margin-bottom: 5px;">WORKS</p>
            <span style="color: var(--hero-sub); font-size: 14px; cursor: pointer;">E-Commerce</span>
            <span style="color: var(--hero-sub); font-size: 14px; cursor: pointer;">Systems</span>
            <span style="color: var(--hero-sub); font-size: 14px; cursor: pointer;">Portfolio</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 15px;">
            <p style="color: var(--hero-title); font-weight: 700; margin-bottom: 5px;">SOCIAL</p>
            <a class="linkTo" style="color: var(--hero-sub); font-size: 14px; cursor: pointer;">GitHub</a>
            <a class="linkTo" style="color: var(--hero-sub); font-size: 14px; cursor: pointer;">Twitter</a>
            <a class="linkTo" style="color: var(--hero-sub); font-size: 14px; cursor: pointer;">Discord</a>
        </div>
    </div>
</footer>`
]






export const finaleHTml = `
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Site</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet"/>
    <style>
        :root {
            --nav-bg: #ffffff;
            --nav-text: #1a1a1a;
            --nav-text-secondary: #555555;
            --nav-border: #e1e1e1;
            --nav-accent: #00d1b2;
            --nav-accent-text: #ffffff;
            --nav-shadow: rgba(0, 0, 0, 0.05);
            --hero-title: #111111;
            --hero-sub: #444444;
            --hero-btn-bg: #111111;
            --hero-btn-text: #ffffff;
        }

        [data-theme="dark"] {
            --nav-bg: #111111;
            --nav-text: #ffffff;
            --nav-text-secondary: #aaaaaa;
            --nav-border: #333333;
            --nav-accent: #00f2ff;
            --nav-accent-text: #000000;
            --nav-shadow: rgba(0, 0, 0, 0.4);
            --hero-title: #ffffff;
            --hero-sub: #a1a1a1;
            --hero-btn-bg: #ffffff;
            --hero-btn-text: #000000;
        }
        html {
            scroll-behavior: smooth;
        }
        body{
            margin : 0;
            padding : 0;
            font-family: "Inter";
        }
    </style>
</head>
<body>
    
</body>
`