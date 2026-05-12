import {cssStylesHeader , cssHero , cssExperience , cssProjects  , finaleHTml, cssFooter} from "./data.js"

const mainHtml = document.getElementById("mainHtml")

let current = ``


// Handle edit Text && Add img
document.addEventListener('dblclick', (e) => {
    if (e.target.tagName === 'H1' || e.target.tagName === 'H2' || e.target.tagName === 'H3' || e.target.tagName === 'H4' || e.target.tagName === 'SPAN' || e.target.tagName === 'A' || e.target.tagName == "P" || e.target.classList.contains('editable')) {
        const element = e.target;

        element.contentEditable = true;
        element.focus();

        element.addEventListener('blur', () => {
            element.contentEditable = false;
        }, { once: true });

        element.addEventListener('keydown', (keyEvt) => {
            if (keyEvt.key === 'Enter') {
                element.blur();
            }
        });
    }
    if(e.target.tagName === "IMG"){
        const imgTarget = e.target
        const imgUrl = prompt("Enter Your Image Here",imgTarget.src) 
        if(imgUrl){
            imgTarget.src = imgUrl
        }
    }

});

// hamdle Remove Tag && handle add a url to "a"
document.addEventListener('contextmenu', (e) => {
    if ((e.target.tagName === 'A' &&  e.target.classList[0] != "linkTo") || e.target.classList[0] === 'expCard' || e.target.classList[0] === 'expCard2' ||  e.target.tagName === 'LI') {
        
        e.preventDefault();

        const target = e.target;
        
        const confirmDelete = confirm(`Delete "${target.innerText.trim()}"?`);
        
        if (confirmDelete) {
            if (target.tagName === 'A' && target.parentElement.tagName === 'LI') {
                target.parentElement.remove();
            }
            else if(target.classList[0] == "expCard"){
                target.parentElement.remove();
            }
            else if(target.classList[0] == "expCard2"){
                target.remove();
            }
             else {
                target.remove();
            }
        }
    }

    if(e.target.tagName == "A" && e.target.classList[0] == "linkTo"){
        e.preventDefault();
        const prompt2 = prompt("Enter Your Url to (the project , socials , mail ...)" , e.target.href)
        console.log(prompt2)
        if(prompt2){
            e.target.href = prompt2
        }
    }
});








const mainLoop = () => {


    window.applyCss = (attr,sectionStyle)=>{
        if(sectionStyle == "header"){
            current = cssStylesHeader[attr]
            const header = document.querySelector("header")
            if(header.textContent.trim() === ''){
                header.innerHTML = current
            }
            else if(mainHtml.querySelector("header").id != attr){
                header.innerHTML = current
            }
        }
        else if(sectionStyle == "hero"){
            current = cssHero[attr]
            const hero = document.querySelector(".hero")
            if(mainHtml.querySelector(".hero").textContent.trim() === ''){
                hero.innerHTML = current
            }
            else if(mainHtml.querySelector(".hero").id != attr){
                hero.innerHTML = current
            }
        }
        else if(sectionStyle == "experience"){
            current = cssExperience[attr]
            const experience = document.querySelector(".experience")
            if(mainHtml.querySelector(".experience").textContent.trim() === ''){
                experience.innerHTML = current
            }
            else if(mainHtml.querySelector(".experience").id != attr){
                experience.innerHTML = current
            }
        }
        else if(sectionStyle == "project"){
            current = cssProjects[attr]
            const project = document.querySelector(".project")
            if(mainHtml.querySelector(".project").textContent.trim() === ''){
                project.innerHTML = current
            }
            else if(mainHtml.querySelector(".project").id != attr){
                project.innerHTML = current
            }
        }
        else if(sectionStyle == "footer"){
            current = cssFooter[attr]
            const footer = document.querySelector(".footer")
            if(mainHtml.querySelector(".footer").textContent.trim() === ''){
                footer.innerHTML = current
            }
            else if(mainHtml.querySelector(".footer").id != attr){
                footer.innerHTML = current
            }
        }
       
    }


    // Add "a" tag in the header
    // window.addHeader = (attr)=>{
    //     const ul = mainHtml.querySelector(".ulList")
    //     current = cssStylesHeader[attr]
    //     const ulData = document.createElement("div")
    //     ulData.innerHTML= current
    //     const li = ulData.querySelector(".ulList")
    //     ul.insertAdjacentHTML("beforeend",li.children[0].outerHTML)
    // }

    // Add experience
    window.addExperinece = (attr)=>{
        const experience = mainHtml.querySelector(".experience")
        const mainDiv0 = experience.querySelector(".experienceCard")
        const expHolder = document.createElement("div")
        expHolder.innerHTML = cssExperience[attr]
        const mainDiv = expHolder.querySelector(".experienceCard")
        mainDiv0.insertAdjacentHTML("beforeend",mainDiv.children[1].outerHTML)
    }


    // Add project
    window.addProject = (attr)=>{
        const project = mainHtml.querySelector(".project")
        const section = project.querySelector("section")
        const proHolder = document.createElement("div")
        proHolder.innerHTML = cssProjects[attr]
        const mainDiv1 = proHolder.querySelector("div")
        section.insertAdjacentHTML("beforeend",mainDiv1.outerHTML)
    }


    // Toggle Dark/light Mode
    window.toggleTheme = () => {
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        html.setAttribute('data-theme', newTheme);
    };





    window.downloadHTML = (fileName = 'index.html') => {
        
        const html = document.createElement("html")
        html.innerHTML = finaleHTml
        const body = html.querySelector("body")
        body.innerHTML = mainHtml.outerHTML + 
        `<script>
            window.toggleTheme = () => {
                const html = document.documentElement;
                const currentTheme = html.getAttribute('data-theme');
                const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
                
                html.setAttribute('data-theme', newTheme);
            };
        </script>`


    const btn = body.querySelectorAll(".addBtn")
    btn.forEach((e,i) => e.remove())

        let siteName="";
        const prompt3 = prompt("Enter Name of the site",siteName)

        const title = html.querySelector("title")

        title.innerText = prompt3
        
        const blob = new Blob([html.outerHTML], { type: 'text/html' });

        
        const url = URL.createObjectURL(blob);

        
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;

        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        
        URL.revokeObjectURL(url);
    };


    requestAnimationFrame(mainLoop)
}

mainLoop()