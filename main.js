const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];
let mouse = {
    x: null,
    y: null
};

// 設定 Canvas 大小
function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initStars();
}

window.addEventListener('resize', resize);

// 在全域捕捉滑鼠位置 (讓滑鼠移到卡片上也能觸發背景互動)
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

// 當滑鼠離開視窗時，重置位置
window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// 星星類別
class Star {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2; // 星星大小
        
        // 隨機移動速度，創造視差層次
        const speedBase = Math.random();
        this.vx = (Math.random() - 0.5) * speedBase * 0.5;
        this.vy = (Math.random() - 0.5) * speedBase * 0.5;
        
        // 顏色稍微有些變化，有些偏藍/紫
        const colors = [
            'rgba(255, 255, 255, opacity)',      // 白
            'rgba(220, 230, 255, opacity)',      // 冰藍
            'rgba(240, 220, 255, opacity)'       // 淡紫
        ];
        this.colorString = colors[Math.floor(Math.random() * colors.length)];
        this.opacity = Math.random() * 0.8 + 0.2;
        
        // 星星閃爍相關
        this.blinkSpeed = Math.random() * 0.02;
        this.blinkDirection = Math.random() > 0.5 ? 1 : -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.colorString.replace('opacity', this.opacity);
        ctx.fill();
    }

    update() {
        // 基本移動
        this.x += this.vx;
        this.y += this.vy;

        // 碰壁重生在另一側，營造無限宇宙感
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // 閃爍邏輯
        this.opacity += this.blinkSpeed * this.blinkDirection;
        if (this.opacity >= 1) {
            this.opacity = 1;
            this.blinkDirection = -1;
        } else if (this.opacity <= 0.1) {
            this.opacity = 0.1;
            this.blinkDirection = 1;
        }

        // 滑鼠互動：連線與排斥
        if (mouse.x != null && mouse.y != null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            // 當滑鼠靠近時，有些星星會被排開，有些會連線
            let interactionRadius = 150;
            if (distance < interactionRadius) {
                // 排斥效果 (輕微)
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const force = (interactionRadius - distance) / interactionRadius;
                
                // 較大的星星有排斥力
                if(this.size > 1) {
                   this.x -= forceDirectionX * force * 2;
                   this.y -= forceDirectionY * force * 2;
                }

                // 畫連線
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(mouse.x, mouse.y);
                const lineOpacity = 1 - (distance / interactionRadius);
                // 使用夢幻的漸層色連線
                ctx.strokeStyle = `rgba(167, 119, 227, ${lineOpacity * 0.3})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }

        this.draw();
    }
}

// 初始化所有星星
function initStars() {
    stars = [];
    // 依據螢幕大小決定星星數量，以優化效能
    const starCount = Math.floor((width * height) / 3000); 
    for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
    }
}

// 動畫主迴圈
function animate() {
    requestAnimationFrame(animate);
    // 清除畫布，但保留一點尾跡效果 (Trail effect)
    ctx.fillStyle = 'rgba(5, 5, 16, 0.2)'; // 配合 CSS 的宇宙黑背景
    ctx.fillRect(0, 0, width, height);

    stars.forEach(star => {
        star.update();
    });
}

// 啟動
resize();
animate();

// 為玻璃卡片增加微妙的 3D 傾斜效果 (跟隨滑鼠)
const card = document.querySelector('.glass-card');
const container = document.querySelector('.container');

container.addEventListener('mousemove', (e) => {
    // 取得卡片中心點
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // 計算滑鼠位置相對於中心的偏移量
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    // 計算旋轉角度 (限制在 +-10 度內)
    const rotateX = -(mouseY / (rect.height / 2)) * 5;
    const rotateY = (mouseX / (rect.width / 2)) * 5;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
});

container.addEventListener('mouseleave', () => {
    // 滑鼠離開時恢復原狀
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
});

container.addEventListener('mouseenter', () => {
    // 進入時取消過渡效果，讓跟隨更即時
    card.style.transition = 'none';
});
