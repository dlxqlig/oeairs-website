// Enhanced Airplane Animation with Multiple Aircraft Types
function initEnhancedAirplanes() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const aircraft = [];
    
    // 不同类型的飞行器
    const aircraftTypes = {
        drone: {
            size: 15,
            speed: 3,
            color: 'rgba(150, 200, 255, 0.8)',
            drawFunc: drawDrone
        },
        airplane: {
            size: 25,
            speed: 2,
            color: 'rgba(255, 255, 255, 0.7)',
            drawFunc: drawAirplane
        },
        helicopter: {
            size: 20,
            speed: 1.5,
            color: 'rgba(200, 220, 255, 0.7)',
            drawFunc: drawHelicopter
        },
        jet: {
            size: 30,
            speed: 4,
            color: 'rgba(180, 200, 255, 0.8)',
            drawFunc: drawJet
        }
    };
    
    // 绘制无人机
    function drawDrone(ctx, x, y, size, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // 机体
        ctx.fillStyle = this.color;
        ctx.fillRect(-size/2, -size/4, size, size/2);
        
        // 四个旋翼
        const rotorPositions = [
            [-size/2, -size/2],
            [size/2, -size/2],
            [-size/2, size/2],
            [size/2, size/2]
        ];
        
        rotorPositions.forEach(pos => {
            ctx.beginPath();
            ctx.arc(pos[0], pos[1], size/4, 0, Math.PI * 2);
            ctx.stroke();
            
            // 旋翼叶片（旋转动画）
            ctx.save();
            ctx.translate(pos[0], pos[1]);
            ctx.rotate(Date.now() * 0.01);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-size/6, 0);
            ctx.lineTo(size/6, 0);
            ctx.moveTo(0, -size/6);
            ctx.lineTo(0, size/6);
            ctx.stroke();
            ctx.restore();
        });
        
        ctx.restore();
    }
    
    // 绘制飞机
    function drawAirplane(ctx, x, y, size, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        
        // 机身
        ctx.beginPath();
        ctx.ellipse(0, 0, size, size * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 机翼
        ctx.beginPath();
        ctx.moveTo(-size * 0.3, 0);
        ctx.lineTo(-size * 0.1, -size * 0.5);
        ctx.lineTo(size * 0.1, -size * 0.5);
        ctx.lineTo(size * 0.3, 0);
        ctx.fill();
        
        // 尾翼
        ctx.beginPath();
        ctx.moveTo(-size * 0.8, 0);
        ctx.lineTo(-size, -size * 0.3);
        ctx.lineTo(-size * 0.7, -size * 0.3);
        ctx.fill();
        
        // 窗户
        ctx.fillStyle = 'rgba(100, 150, 255, 0.9)';
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.arc(size * (0.2 + i * 0.2), 0, size * 0.05, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    // 绘制直升机
    function drawHelicopter(ctx, x, y, size, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.fillStyle = this.color;
        ctx.strokeStyle = this.color;
        
        // 机身
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.8, size * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 尾部
        ctx.fillRect(-size * 0.8, -size * 0.1, -size * 0.6, size * 0.2);
        
        // 主旋翼
        ctx.save();
        ctx.rotate(Date.now() * 0.02);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-size * 1.2, 0);
        ctx.lineTo(size * 1.2, 0);
        ctx.moveTo(0, -size * 1.2);
        ctx.lineTo(0, size * 1.2);
        ctx.stroke();
        ctx.restore();
        
        // 尾旋翼
        ctx.save();
        ctx.translate(-size * 1.4, 0);
        ctx.rotate(Date.now() * 0.03);
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        
        // 起落架
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-size * 0.3, size * 0.4);
        ctx.lineTo(-size * 0.3, size * 0.6);
        ctx.moveTo(size * 0.3, size * 0.4);
        ctx.lineTo(size * 0.3, size * 0.6);
        ctx.stroke();
        
        ctx.restore();
    }
    
    // 绘制喷气式飞机
    function drawJet(ctx, x, y, size, rotation) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // 创建渐变
        const gradient = ctx.createLinearGradient(-size, 0, size, 0);
        gradient.addColorStop(0, 'rgba(150, 180, 255, 0.8)');
        gradient.addColorStop(1, 'rgba(200, 220, 255, 0.8)');
        ctx.fillStyle = gradient;
        
        // 流线型机身
        ctx.beginPath();
        ctx.moveTo(size, 0);
        ctx.quadraticCurveTo(size * 0.8, -size * 0.15, 0, -size * 0.1);
        ctx.quadraticCurveTo(-size * 0.5, -size * 0.08, -size, 0);
        ctx.quadraticCurveTo(-size * 0.5, size * 0.08, 0, size * 0.1);
        ctx.quadraticCurveTo(size * 0.8, size * 0.15, size, 0);
        ctx.fill();
        
        // 三角翼
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-size * 0.6, -size * 0.8);
        ctx.lineTo(-size * 0.2, 0);
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-size * 0.6, size * 0.8);
        ctx.lineTo(-size * 0.2, 0);
        ctx.fill();
        
        // 尾翼
        ctx.beginPath();
        ctx.moveTo(-size * 0.8, 0);
        ctx.lineTo(-size, -size * 0.4);
        ctx.lineTo(-size * 0.7, 0);
        ctx.fill();
        
        // 引擎火焰
        if (Math.random() > 0.3) {
            const flameGradient = ctx.createLinearGradient(-size, 0, -size * 1.5, 0);
            flameGradient.addColorStop(0, 'rgba(255, 200, 100, 0.8)');
            flameGradient.addColorStop(0.5, 'rgba(255, 150, 50, 0.5)');
            flameGradient.addColorStop(1, 'rgba(255, 100, 0, 0)');
            ctx.fillStyle = flameGradient;
            
            ctx.beginPath();
            ctx.moveTo(-size, -size * 0.05);
            ctx.lineTo(-size * (1.3 + Math.random() * 0.2), 0);
            ctx.lineTo(-size, size * 0.05);
            ctx.fill();
        }
        
        ctx.restore();
    }
    
    // 飞行器类
    class Aircraft {
        constructor(type) {
            this.type = aircraftTypes[type];
            this.reset();
            this.x = Math.random() * canvas.width;
        }
        
        reset() {
            const fromLeft = Math.random() > 0.5;
            this.x = fromLeft ? -50 : canvas.width + 50;
            this.y = Math.random() * canvas.height * 0.8 + canvas.height * 0.1;
            this.speed = (this.type.speed + Math.random() - 0.5) * (fromLeft ? 1 : -1);
            this.size = this.type.size + Math.random() * 10 - 5;
            this.wobble = Math.random() * 0.5 + 0.5;
            this.wobbleSpeed = Math.random() * 0.02 + 0.01;
            this.time = Math.random() * Math.PI * 2;
            this.rotation = fromLeft ? 0 : Math.PI;
            this.color = this.type.color;
        }
        
        update() {
            this.x += this.speed;
            this.time += this.wobbleSpeed;
            this.y += Math.sin(this.time) * this.wobble;
            
            if ((this.speed > 0 && this.x > canvas.width + 50) ||
                (this.speed < 0 && this.x < -50)) {
                this.reset();
            }
        }
        
        draw() {
            this.type.drawFunc.call(this, ctx, this.x, this.y, this.size, this.rotation);
        }
    }
    
    // 创建不同类型的飞行器
    const types = ['drone', 'airplane', 'helicopter', 'jet'];
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const randomType = types[Math.floor(Math.random() * types.length)];
            aircraft.push(new Aircraft(randomType));
        }, i * 1500);
    }
    
    // 动画循环
    function animate() {
        // 完全清除画布，无拖尾效果
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 更新和绘制飞行器
        aircraft.forEach(craft => {
            craft.update();
            craft.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // 响应窗口大小变化
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// 导出函数供主脚本使用
window.initEnhancedAirplanes = initEnhancedAirplanes;