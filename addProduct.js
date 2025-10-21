// addProduct.js

import home, { handleHomeBind } from "./home.js" 
import { getApiBaseUrl } from "./index.js"

let addProduct = () => {
    return `
    <div class="form-container">
        <button id="home-btn" class="nav-button">
            <i class="fa-solid fa-house"></i> Home
        </button>
        <form action="" >
            <div>
                <h2>Add Products</h2>
            </div>
        
            <div class="form-group">
                <input type="text" name="title" placeholder="Title">
                <i class="fa-solid fa-heading"></i>
            </div>
            <div class="form-group">
                <input type="number" name="price" placeholder="price">
                <i class="fa-solid fa-hand-holding-dollar"></i>
            </div>
            
            <div class="form-group">
                <select name="category">
                    <option value="selectCategory" selected disabled >Select category</option>
                    <option value="electronics" >Electronics</option>
                    <option value="mensWear" >Mens Wear</option>
                    <option value="womensWear" >Womens wear</option>
                    <option value="kids" >Kids</option>
                </select>
            </div>
            <div class="form-group">
                <textarea name="description" placeholder="Type Description of a Product"></textarea>
                <i class="fa-solid fa-audio-description"></i>
            </div>

            <div class="file-input-group">
                <label for="image">Upload Image</label>
                <input id="image" type="file" accept=".png, .jpg, .jpeg" name="image">
            </div>
        </form>
    </div>
    `
}


export let handleProductBind=()=>{
    const root = document.getElementById('root');
    let state={
        setState(name, value){
            this[name] = value
        } 
    }

    const form = document.querySelector(".form-container > form");
    const homeButton = document.getElementById('home-btn');
    const inputs = form ? form.querySelectorAll("input") : [];
    const textArea = form ? form.querySelector("textarea") : null;
    const select = form ? form.querySelector("select[name='category']") : null;
    
    if (!form) {
        console.error("Form element not found. Cannot bind event handlers.");
        return;
    }


    function handleChange(e){
        let {name,value,files}=e.target
        if(name=="image"){
            value=files[0]
            const reader=new FileReader()
            reader.onload=function(){
                setTimeout(()=>{
                    const header = form.children[0]; 
                    header.style.display = "none";
                    
                    const formGroups = form.querySelectorAll('.form-group');
                    formGroups.forEach(group => group.style.display = 'none');
                    
                    const fileInputGroup = form.querySelector('.file-input-group');
                    if (fileInputGroup) {
                        fileInputGroup.style.display = 'none';
                    }

                    const previewDiv = document.createElement('div');
                    previewDiv.className = 'image-preview';
                    previewDiv.innerHTML = `<img src="${reader.result}" alt="${state.title || 'Product'}" />`;

                    form.appendChild(previewDiv);

                    const actionsDiv = document.createElement('div');
                    actionsDiv.className = 'form-actions';
                    actionsDiv.innerHTML = `<button type="submit" id="confettiBtn">Submit</button>`; 

                    form.appendChild(actionsDiv);
                    form.style.minHeight = '600px';

                    setTimeout(() => {
                        previewDiv.style.transform = 'rotateX(360deg)';
                    }, 500);
                },500)
            }
            reader.readAsDataURL(value)
            state.setState(name,value)
        }else{
            state.setState(name,value)
        }
    }

    function handleSubmit(e){
        e.preventDefault()
        design(); 
        let {title,category,image,price,description}=state

        let payload={title,category,image,price,description}
        console.log(payload);
        let formData=new FormData()
        for(let data in payload){
            formData.append(data,payload[data])
        };

        (async()=>{
            try {
                const apiBaseUrl = getApiBaseUrl();
                let res=await fetch(`${apiBaseUrl}/api/products/add`,{
                    method:"POST",
                    body:formData
                })
                console.log(res);
                let data=await res.json()
                if(res.status==201){
                    setTimeout(() => {
                        alert(`${data.message}`)
                        history.pushState({},"", "/home") 
                        root.innerHTML = home()
                        handleHomeBind() 
                    }, 2000);
                }else{
                    alert("Something went wrong with the server request.")
                }

            } catch (error) {
                console.error(error);
                alert("Network error: Could not reach the server.")
            }

        })();
    }
    
    if (homeButton) {
        homeButton.addEventListener('click', () => {
            history.pushState({}, "", "/home"); 
            root.innerHTML = home(); 
            handleHomeBind(); 
        });
    }
    if(select) select.addEventListener("change", handleChange)
    if(form) form.addEventListener('submit',handleSubmit)
    inputs.forEach(input=>{
        input.addEventListener('change', handleChange)
    })
    if(textArea) textArea.addEventListener('change', handleChange)


    const design = ()=>{
        if (typeof confetti === 'undefined') {
            console.warn("Confetti library is not available.");
            return;
        }
        const defaults = {
            spread: 360,
            ticks: 50,
            gravity: 0,
            decay: 0.94,
            startVelocity: 30,
            shapes: ["star"],
            colors: ["FFE400", "FFBD00", "E89400", "FFCA6C", "FDFFB8"],
        };

        function shoot() {
            confetti({
                ...defaults,
                particleCount: 40,
                scalar: 1.2,
                shapes: ["star"],
            });

            confetti({
                ...defaults,
                particleCount: 10,
                scalar: 0.75,
                shapes: ["circle"],
            });
        }

        setTimeout(shoot, 0);
        setTimeout(shoot, 100);
        setTimeout(shoot, 200);
    }
}

export default addProduct