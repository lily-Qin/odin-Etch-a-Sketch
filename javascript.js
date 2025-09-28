const container = document.getElementById("container");
const resetButton = document.getElementById("reset-button");
let currentMode = "default"; // 默认模式

function getRandomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}
// const anothercontainer = document.getElementById("anothercontainer");
function createGrid(size) {
  // 清空旧的
  container.innerHTML = "";
    // 每个格子边长
  const squareSize = 800 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;
    square.dataset.opacity = 0;

    square.addEventListener("mouseover", () => {
        if (currentMode === "default") {
            square.style.backgroundColor = "rgb(221, 208, 252)";
            square.style.opacity = "1";
        } else if (currentMode === "random") {
            square.style.backgroundColor = getRandomRGB();
            square.style.opacity = "1";
        } else if (currentMode === "gray") {
            if (!square.dataset.opacity) square.dataset.opacity = 0.1;
            else square.dataset.opacity = Math.min(parseFloat(square.dataset.opacity) + 0.1, 1);
            square.style.backgroundColor = "rgb(75, 3, 242)";
            square.style.opacity = square.dataset.opacity;
        }
    });


//   for (let i = 0; i < size * size; i++) {
//     const square = document.createElement("div");
//     square.classList.add("square");
//     // 鼠标经过时改颜色
//     // square.addEventListener("mouseenter", () => {
//     //     square.style.backgroundColor = "rgb(221, 208, 252)";
//     //   });
    container.appendChild(square);
  }
}
function createGrid_js(size) {
    // 清空旧的
    anothercontainer.innerHTML = "";
  
    for (let i = 0; i < size * size; i++) {
      const square = document.createElement("div");
      square.classList.add("square");
    //   鼠标经过时改颜色
    //   square.addEventListener("mouseenter", () => {
    //       square.style.backgroundColor = "rgb(221, 208, 252)";
    //     });
      anothercontainer.appendChild(square);
    }
  }
 // 推荐：事件委托，监听 container 上的 mouseover
//  container.addEventListener('mouseover', (e) => {
//     const target = e.target;
//     if (target && target.classList.contains('square')) {
//       // 留下笔迹：设定背景色
//       target.style.backgroundColor = "rgb(221, 208, 252)";
//     }
//   });

  
document.getElementById("defaultMode").addEventListener("click", () => currentMode = "default");
document.getElementById("randomMode").addEventListener("click", () => currentMode = "random");
document.getElementById("grayMode").addEventListener("click", () => currentMode = "gray");

// 创建 16x16 网格
createGrid(16);
// createGrid_js(16);
// 按钮点击时
resetButton.addEventListener("click", () => {
    let newSize = prompt("请输入新的网格大小 (最大 100)：");
    newSize = parseInt(newSize);
  
    if (newSize > 0 && newSize <= 100) {
      createGrid(newSize);
    } else {
      alert("请输入 1 到 100 之间的数字！");
    }
  });

