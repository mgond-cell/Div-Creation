function createDiv(width, height, text) {

  const newDiv = document.createElement("div");

    // Set width and height with px unit
    newDiv.style.width = width + "px";
    newDiv.style.height = height + "px";

    // Add text content
    newDiv.textContent = text;

    // Append to container
    document.getElementById("container").appendChild(newDiv);
   
    
}
createDiv(10, 10, "Hello Mithilesh");




// Do not change this code
Window.createDiv = createDiv;