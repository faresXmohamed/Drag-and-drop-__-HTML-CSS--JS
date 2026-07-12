let input=document.getElementById('inputText');
let btnSup=document.getElementById('sup');
let boxs=document.querySelectorAll('.outputs .box'); 
let drag=null;
btnSup.onclick=function(e){
    e.preventDefault();
    if(input.value != ''){
        let value=input.value;
        input.value='';
        let newP=document.createElement('p');
        newP.innerText=value;
        newP.draggable='true';
        boxs[0].appendChild(newP);
    }
    dragItem();
}
function dragItem(){
    let items=document.querySelectorAll('.outputs .box p');
    items.forEach(ele=>{
        ele.addEventListener("dragstart",function(){
            ele.style.opacity=.5;
            drag=ele;
        });
        ele.addEventListener("dragend",function(){
            ele.style.opacity=1;
            drag=null;
        })
    })
    boxs.forEach(box=>{
            box.addEventListener('dragover',function(e){
                e.preventDefault();
                this.style.backgroundColor='#090';
                this.style.color='white';
            })
            box.addEventListener('dragleave',function(){
                this.style.backgroundColor='white';
                this.style.color='black';
            })

            box.addEventListener('drop',function(){
                this.appendChild(drag);
                this.style.backgroundColor='white';
                this.style.color='black';
            })
        })
}