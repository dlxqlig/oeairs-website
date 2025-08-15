// Ultra Realistic Airplane Animation
function initRealisticAirplanes() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const aircraft = [];
    
    // 飞行器配置 - 更真实的设计（缩小尺寸）
    const aircraftTypes = {
        // 民航客机
        airliner: {
            size: 20,  // 从40减小到20
            speed: 2.5,
            name: '客机',
            drawFunc: drawAirliner
        },
        // 小型私人飞机
        cessna: {
            size: 12,  // 从25减小到12
            speed: 2,
            name: '小型飞机',
            drawFunc: drawCessna
        },
        // 直升机
        helicopter: {
            size: 15,  // 从30减小到15
            speed: 1.8,
            name: '直升机',
            drawFunc: drawHelicopter
        },
        // 战斗机
        fighter: {
            size: 18,  // 从35减小到18
            speed: 4,
            name: '战斗机',
            drawFunc: drawFighter
        },
        // 货运飞机
        cargo: {
            size: 22,  // 从45减小到22
            speed: 2,
            name: '货机',
            drawFunc: drawCargo
        },
        // 四旋翼无人机
        quadcopter: {
            size: 10,  // 从20减小到10
            speed: 3,
            name: '无人机',
            drawFunc: drawQuadcopter
        }
    };
    
    // 绘制民航客机 - 超逼真版本
    function drawAirliner(ctx, x, y, size, rotation, wobblePhase) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // 机身阴影
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;
        
        // 主机身 - 流线型
        const gradient = ctx.createLinearGradient(-size, 0, size, 0);
        gradient.addColorStop(0, 'rgba(240, 245, 255, 0.9)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
        gradient.addColorStop(1, 'rgba(230, 235, 245, 0.9)');
        ctx.fillStyle = gradient;
        
        ctx.beginPath();
        ctx.moveTo(size, 0);
        ctx.quadraticCurveTo(size * 0.9, -size * 0.12, size * 0.3, -size * 0.15);
        ctx.lineTo(-size * 0.6, -size * 0.12);
        ctx.quadraticCurveTo(-size * 0.9, -size * 0.08, -size, 0);
        ctx.quadraticCurveTo(-size * 0.9, size * 0.08, -size * 0.6, size * 0.12);
        ctx.lineTo(size * 0.3, size * 0.15);
        ctx.quadraticCurveTo(size * 0.9, size * 0.12, size, 0);
        ctx.closePath();
        ctx.fill();
        
        // 机身细节线条
        ctx.strokeStyle = 'rgba(100, 120, 150, 0.3)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
        
        // 主翼
        ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
        ctx.shadowBlur = 5;
        const wingGradient = ctx.createLinearGradient(0, -size * 0.8, 0, 0);
        wingGradient.addColorStop(0, 'rgba(220, 230, 245, 0.9)');
        wingGradient.addColorStop(1, 'rgba(240, 245, 255, 0.95)');
        ctx.fillStyle = wingGradient;
        
        ctx.beginPath();
        // 左翼
        ctx.moveTo(-size * 0.1, 0);
        ctx.lineTo(-size * 0.4, -size * 0.8);
        ctx.lineTo(-size * 0.2, -size * 0.85);
        ctx.lineTo(size * 0.2, -size * 0.2);
        ctx.lineTo(size * 0.15, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // 右翼（镜像）
        ctx.beginPath();
        ctx.moveTo(-size * 0.1, 0);
        ctx.lineTo(-size * 0.4, size * 0.8);
        ctx.lineTo(-size * 0.2, size * 0.85);
        ctx.lineTo(size * 0.2, size * 0.2);
        ctx.lineTo(size * 0.15, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // 小翼（翼尖小翼）
        ctx.fillStyle = 'rgba(200, 210, 230, 0.9)';
        ctx.fillRect(-size * 0.42, -size * 0.85, size * 0.08, -size * 0.1);
        ctx.fillRect(-size * 0.42, size * 0.85, size * 0.08, size * 0.1);
        
        // 尾翼
        ctx.fillStyle = wingGradient;
        ctx.beginPath();
        ctx.moveTo(-size * 0.8, 0);
        ctx.lineTo(-size, -size * 0.35);
        ctx.lineTo(-size * 0.9, -size * 0.35);
        ctx.lineTo(-size * 0.7, -size * 0.05);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        
        // 水平尾翼
        ctx.beginPath();
        ctx.moveTo(-size * 0.85, -size * 0.02);
        ctx.lineTo(-size * 0.95, -size * 0.25);
        ctx.lineTo(-size * 0.85, -size * 0.25);
        ctx.lineTo(-size * 0.75, -size * 0.02);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(-size * 0.85, size * 0.02);
        ctx.lineTo(-size * 0.95, size * 0.25);
        ctx.lineTo(-size * 0.85, size * 0.25);
        ctx.lineTo(-size * 0.75, size * 0.02);
        ctx.closePath();
        ctx.fill();
        
        // 引擎（挂在机翼下）
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 3;
        ctx.fillStyle = 'rgba(180, 190, 210, 0.95)';
        // 左引擎
        ctx.beginPath();
        ctx.ellipse(-size * 0.15, -size * 0.35, size * 0.08, size * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        // 右引擎
        ctx.beginPath();
        ctx.ellipse(-size * 0.15, size * 0.35, size * 0.08, size * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 引擎进气口
        ctx.fillStyle = 'rgba(60, 70, 90, 0.8)';
        ctx.beginPath();
        ctx.ellipse(-size * 0.1, -size * 0.35, size * 0.04, size * 0.08, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(-size * 0.1, size * 0.35, size * 0.04, size * 0.08, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 驾驶舱窗户
        ctx.shadowColor = 'transparent';
        ctx.fillStyle = 'rgba(80, 120, 180, 0.9)';
        ctx.beginPath();
        ctx.moveTo(size * 0.95, 0);
        ctx.quadraticCurveTo(size * 0.85, -size * 0.08, size * 0.7, -size * 0.08);
        ctx.lineTo(size * 0.7, size * 0.08);
        ctx.quadraticCurveTo(size * 0.85, size * 0.08, size * 0.95, 0);
        ctx.closePath();
        ctx.fill();
        
        // 驾驶舱窗户反光
        ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.fillRect(size * 0.75, -size * 0.04, size * 0.1, size * 0.02);
        
        // 客舱窗户
        ctx.fillStyle = 'rgba(70, 100, 150, 0.7)';
        for (let i = 0; i < 8; i++) {
            const windowX = size * 0.5 - i * size * 0.12;
            ctx.beginPath();
            ctx.ellipse(windowX, -size * 0.08, size * 0.025, size * 0.03, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(windowX, size * 0.08, size * 0.025, size * 0.03, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 航空公司标志（简单的条纹）
        ctx.strokeStyle = 'rgba(0, 100, 200, 0.5)';
        ctx.lineWidth = size * 0.02;
        ctx.beginPath();
        ctx.moveTo(-size * 0.9, -size * 0.12);
        ctx.lineTo(-size * 0.9, size * 0.12);
        ctx.stroke();
        
        // 起落架舱门线
        ctx.strokeStyle = 'rgba(100, 120, 150, 0.2)';
        ctx.lineWidth = 0.5;
        ctx.strokeRect(size * 0.1, -size * 0.04, size * 0.1, size * 0.08);
        ctx.strokeRect(-size * 0.3, -size * 0.04, size * 0.1, size * 0.08);
        
        ctx.restore();
    }
    
    // 绘制小型私人飞机
    function drawCessna(ctx, x, y, size, rotation, wobblePhase) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // 机身
        const bodyGradient = ctx.createLinearGradient(-size, 0, size, 0);
        bodyGradient.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
        bodyGradient.addColorStop(0.3, 'rgba(250, 250, 250, 0.9)');
        bodyGradient.addColorStop(1, 'rgba(240, 240, 240, 0.85)');
        ctx.fillStyle = bodyGradient;
        
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.9, size * 0.2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 装饰条纹
        ctx.fillStyle = 'rgba(200, 50, 50, 0.7)';
        ctx.fillRect(-size * 0.8, -size * 0.02, size * 1.6, size * 0.04);
        
        // 高翼设计
        ctx.fillStyle = 'rgba(240, 240, 240, 0.9)';
        ctx.fillRect(-size * 0.2, -size * 0.15, size * 0.4, -size * 0.8);
        
        // 翼支柱
        ctx.strokeStyle = 'rgba(150, 150, 150, 0.8)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-size * 0.1, -size * 0.15);
        ctx.lineTo(-size * 0.15, -size * 0.5);
        ctx.moveTo(size * 0.1, -size * 0.15);
        ctx.lineTo(size * 0.15, -size * 0.5);
        ctx.stroke();
        
        // 尾翼
        ctx.fillStyle = 'rgba(240, 240, 240, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-size * 0.7, 0);
        ctx.lineTo(-size * 0.9, -size * 0.3);
        ctx.lineTo(-size * 0.75, -size * 0.3);
        ctx.lineTo(-size * 0.6, 0);
        ctx.closePath();
        ctx.fill();
        
        // 水平尾翼
        ctx.fillRect(-size * 0.85, -size * 0.02, size * 0.25, -size * 0.25);
        ctx.fillRect(-size * 0.85, size * 0.02, size * 0.25, size * 0.25);
        
        // 螺旋桨
        ctx.save();
        ctx.translate(size * 0.9, 0);
        ctx.rotate(Date.now() * 0.02);
        ctx.fillStyle = 'rgba(100, 100, 100, 0.6)';
        ctx.fillRect(-size * 0.02, -size * 0.4, size * 0.04, size * 0.8);
        ctx.fillRect(-size * 0.4, -size * 0.02, size * 0.8, size * 0.04);
        ctx.restore();
        
        // 引擎罩
        ctx.fillStyle = 'rgba(150, 150, 150, 0.8)';
        ctx.beginPath();
        ctx.arc(size * 0.9, 0, size * 0.1, 0, Math.PI * 2);
        ctx.fill();
        
        // 驾驶舱
        ctx.fillStyle = 'rgba(80, 120, 180, 0.8)';
        ctx.beginPath();
        ctx.ellipse(size * 0.3, 0, size * 0.2, size * 0.12, 0, -Math.PI, 0);
        ctx.fill();
        
        // 起落架
        ctx.strokeStyle = 'rgba(100, 100, 100, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        // 前轮
        ctx.moveTo(size * 0.5, size * 0.2);
        ctx.lineTo(size * 0.5, size * 0.35);
        // 后轮
        ctx.moveTo(-size * 0.1, size * 0.2);
        ctx.lineTo(-size * 0.1, size * 0.35);
        ctx.moveTo(size * 0.1, size * 0.2);
        ctx.lineTo(size * 0.1, size * 0.35);
        ctx.stroke();
        
        // 轮子
        ctx.fillStyle = 'rgba(50, 50, 50, 0.8)';
        ctx.beginPath();
        ctx.arc(size * 0.5, size * 0.35, size * 0.04, 0, Math.PI * 2);
        ctx.arc(-size * 0.1, size * 0.35, size * 0.04, 0, Math.PI * 2);
        ctx.arc(size * 0.1, size * 0.35, size * 0.04, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }
    
    // 绘制直升机
    function drawHelicopter(ctx, x, y, size, rotation, wobblePhase) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // 机身
        const bodyGradient = ctx.createLinearGradient(0, -size * 0.3, 0, size * 0.3);
        bodyGradient.addColorStop(0, 'rgba(100, 150, 200, 0.9)');
        bodyGradient.addColorStop(1, 'rgba(80, 120, 180, 0.9)');
        ctx.fillStyle = bodyGradient;
        
        // 主机身（水滴形）
        ctx.beginPath();
        ctx.moveTo(size * 0.6, 0);
        ctx.quadraticCurveTo(size * 0.5, -size * 0.25, 0, -size * 0.3);
        ctx.quadraticCurveTo(-size * 0.6, -size * 0.25, -size * 0.7, 0);
        ctx.quadraticCurveTo(-size * 0.6, size * 0.25, 0, size * 0.3);
        ctx.quadraticCurveTo(size * 0.5, size * 0.25, size * 0.6, 0);
        ctx.closePath();
        ctx.fill();
        
        // 驾驶舱玻璃
        ctx.fillStyle = 'rgba(150, 180, 220, 0.8)';
        ctx.beginPath();
        ctx.moveTo(size * 0.6, 0);
        ctx.quadraticCurveTo(size * 0.4, -size * 0.2, size * 0.1, -size * 0.2);
        ctx.lineTo(size * 0.1, size * 0.2);
        ctx.quadraticCurveTo(size * 0.4, size * 0.2, size * 0.6, 0);
        ctx.closePath();
        ctx.fill();
        
        // 玻璃反光
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillRect(size * 0.3, -size * 0.1, size * 0.15, size * 0.05);
        
        // 尾梁
        ctx.fillStyle = 'rgba(90, 130, 180, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-size * 0.5, -size * 0.05);
        ctx.lineTo(-size * 1.2, -size * 0.02);
        ctx.lineTo(-size * 1.2, size * 0.02);
        ctx.lineTo(-size * 0.5, size * 0.05);
        ctx.closePath();
        ctx.fill();
        
        // 垂直尾翼
        ctx.beginPath();
        ctx.moveTo(-size * 1.1, 0);
        ctx.lineTo(-size * 1.3, -size * 0.2);
        ctx.lineTo(-size * 1.15, -size * 0.2);
        ctx.lineTo(-size * 1.0, 0);
        ctx.closePath();
        ctx.fill();
        
        // 主旋翼桅杆
        ctx.fillStyle = 'rgba(100, 100, 100, 0.8)';
        ctx.fillRect(-size * 0.02, -size * 0.35, size * 0.04, size * 0.1);
        
        // 主旋翼
        ctx.save();
        ctx.translate(0, -size * 0.3);
        ctx.rotate(Date.now() * 0.03 + wobblePhase);
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.4)';
        ctx.lineWidth = 2;
        
        // 旋翼叶片（4片）
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.rotate(i * Math.PI / 2);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(size * 1.5, 0);
            ctx.stroke();
            
            // 叶片形状
            ctx.fillStyle = 'rgba(80, 80, 80, 0.3)';
            ctx.beginPath();
            ctx.moveTo(size * 0.2, -size * 0.02);
            ctx.lineTo(size * 1.5, -size * 0.01);
            ctx.lineTo(size * 1.5, size * 0.01);
            ctx.lineTo(size * 0.2, size * 0.02);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.restore();
        
        // 尾旋翼
        ctx.save();
        ctx.translate(-size * 1.25, 0);
        ctx.rotate(Date.now() * 0.05);
        ctx.strokeStyle = 'rgba(60, 60, 60, 0.5)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.rotate(i * Math.PI / 2);
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(size * 0.25, 0);
            ctx.stroke();
            ctx.restore();
        }
        ctx.restore();
        
        // 起落橇
        ctx.strokeStyle = 'rgba(100, 100, 100, 0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        // 左橇
        ctx.moveTo(-size * 0.4, size * 0.3);
        ctx.quadraticCurveTo(0, size * 0.35, size * 0.4, size * 0.3);
        ctx.moveTo(-size * 0.3, size * 0.3);
        ctx.lineTo(-size * 0.3, size * 0.15);
        ctx.moveTo(size * 0.3, size * 0.3);
        ctx.lineTo(size * 0.3, size * 0.15);
        ctx.stroke();
        
        // 右橇（略微偏移以显示立体感）
        ctx.strokeStyle = 'rgba(100, 100, 100, 0.6)';
        ctx.beginPath();
        ctx.moveTo(-size * 0.4, size * 0.25);
        ctx.quadraticCurveTo(0, size * 0.3, size * 0.4, size * 0.25);
        ctx.stroke();
        
        ctx.restore();
    }
    
    // 绘制战斗机
    function drawFighter(ctx, x, y, size, rotation, wobblePhase) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // 机身（流线型）
        const bodyGradient = ctx.createLinearGradient(-size, 0, size, 0);
        bodyGradient.addColorStop(0, 'rgba(120, 130, 140, 0.9)');
        bodyGradient.addColorStop(0.5, 'rgba(150, 160, 170, 0.95)');
        bodyGradient.addColorStop(1, 'rgba(130, 140, 150, 0.9)');
        ctx.fillStyle = bodyGradient;
        
        // 尖锐的机头和流线机身
        ctx.beginPath();
        ctx.moveTo(size * 1.2, 0);
        ctx.lineTo(size * 0.8, -size * 0.08);
        ctx.lineTo(-size * 0.5, -size * 0.1);
        ctx.lineTo(-size, -size * 0.05);
        ctx.lineTo(-size, size * 0.05);
        ctx.lineTo(-size * 0.5, size * 0.1);
        ctx.lineTo(size * 0.8, size * 0.08);
        ctx.closePath();
        ctx.fill();
        
        // 三角翼
        ctx.fillStyle = 'rgba(140, 150, 160, 0.9)';
        ctx.beginPath();
        ctx.moveTo(size * 0.3, 0);
        ctx.lineTo(-size * 0.7, -size * 0.9);
        ctx.lineTo(-size * 0.4, -size * 0.9);
        ctx.lineTo(-size * 0.2, 0);
        ctx.closePath();
        ctx.fill();
        
        ctx.beginPath();
        ctx.moveTo(size * 0.3, 0);
        ctx.lineTo(-size * 0.7, size * 0.9);
        ctx.lineTo(-size * 0.4, size * 0.9);
        ctx.lineTo(-size * 0.2, 0);
        ctx.closePath();
        ctx.fill();
        
        // 垂直尾翼
        ctx.beginPath();
        ctx.moveTo(-size * 0.7, 0);
        ctx.lineTo(-size * 1, -size * 0.4);
        ctx.lineTo(-size * 0.85, -size * 0.4);
        ctx.lineTo(-size * 0.6, 0);
        ctx.closePath();
        ctx.fill();
        
        // 座舱罩
        ctx.fillStyle = 'rgba(80, 120, 180, 0.85)';
        ctx.beginPath();
        ctx.ellipse(size * 0.4, 0, size * 0.25, size * 0.1, 0, -Math.PI, 0);
        ctx.fill();
        
        // 座舱罩反光
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.fillRect(size * 0.35, -size * 0.05, size * 0.1, size * 0.02);
        
        // 进气口
        ctx.fillStyle = 'rgba(50, 50, 50, 0.8)';
        ctx.fillRect(size * 0.1, -size * 0.12, size * 0.15, size * 0.04);
        ctx.fillRect(size * 0.1, size * 0.08, size * 0.15, size * 0.04);
        
        // 喷气引擎尾焰
        if (Math.random() > 0.2) {
            const flameGradient = ctx.createLinearGradient(-size, 0, -size * 1.8, 0);
            flameGradient.addColorStop(0, 'rgba(255, 200, 100, 0.9)');
            flameGradient.addColorStop(0.3, 'rgba(255, 150, 50, 0.7)');
            flameGradient.addColorStop(0.6, 'rgba(255, 100, 0, 0.4)');
            flameGradient.addColorStop(1, 'rgba(255, 50, 0, 0)');
            ctx.fillStyle = flameGradient;
            
            const flameLength = size * (0.5 + Math.random() * 0.3);
            ctx.beginPath();
            ctx.moveTo(-size, -size * 0.03);
            ctx.lineTo(-size - flameLength, 0);
            ctx.lineTo(-size, size * 0.03);
            ctx.closePath();
            ctx.fill();
        }
        
        // 导弹（机翼下）
        ctx.fillStyle = 'rgba(180, 60, 60, 0.8)';
        ctx.fillRect(-size * 0.4, -size * 0.7, size * 0.15, size * 0.04);
        ctx.fillRect(-size * 0.4, size * 0.66, size * 0.15, size * 0.04);
        
        ctx.restore();
    }
    
    // 绘制货运飞机
    function drawCargo(ctx, x, y, size, rotation, wobblePhase) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // 粗壮的机身
        const bodyGradient = ctx.createLinearGradient(0, -size * 0.25, 0, size * 0.25);
        bodyGradient.addColorStop(0, 'rgba(200, 210, 220, 0.9)');
        bodyGradient.addColorStop(1, 'rgba(180, 190, 200, 0.9)');
        ctx.fillStyle = bodyGradient;
        
        ctx.beginPath();
        ctx.ellipse(0, 0, size, size * 0.25, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // 货舱门线条
        ctx.strokeStyle = 'rgba(100, 100, 100, 0.3)';
        ctx.lineWidth = 1;
        ctx.strokeRect(-size * 0.8, -size * 0.2, size * 0.3, size * 0.4);
        
        // 高置机翼
        ctx.fillStyle = 'rgba(190, 200, 210, 0.9)';
        ctx.fillRect(-size * 0.3, -size * 0.25, size * 0.6, -size * 0.9);
        ctx.fillRect(-size * 0.3, size * 0.25, size * 0.6, size * 0.9);
        
        // 大型引擎
        ctx.fillStyle = 'rgba(160, 170, 180, 0.9)';
        ctx.beginPath();
        ctx.ellipse(-size * 0.2, -size * 0.5, size * 0.12, size * 0.15, 0, 0, Math.PI * 2);
        ctx.ellipse(-size * 0.2, size * 0.5, size * 0.12, size * 0.15, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // T型尾翼
        ctx.fillStyle = 'rgba(190, 200, 210, 0.9)';
        ctx.beginPath();
        ctx.moveTo(-size * 0.8, 0);
        ctx.lineTo(-size, -size * 0.4);
        ctx.lineTo(-size * 0.9, -size * 0.4);
        ctx.lineTo(-size * 0.7, 0);
        ctx.closePath();
        ctx.fill();
        
        // 顶部水平尾翼
        ctx.fillRect(-size * 1.05, -size * 0.42, size * 0.35, -size * 0.3);
        ctx.fillRect(-size * 1.05, -size * 0.38, size * 0.35, size * 0.3);
        
        // 驾驶舱窗户
        ctx.fillStyle = 'rgba(80, 120, 180, 0.8)';
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.ellipse(size * (0.8 - i * 0.08), -size * 0.15, size * 0.03, size * 0.04, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        
        // 货运公司标志
        ctx.fillStyle = 'rgba(255, 150, 0, 0.7)';
        ctx.font = `${size * 0.15}px Arial`;
        ctx.fillText('CARGO', -size * 0.4, 0);
        
        ctx.restore();
    }
    
    // 绘制四旋翼无人机
    function drawQuadcopter(ctx, x, y, size, rotation, wobblePhase) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // 中心机体
        const bodyGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 0.3);
        bodyGradient.addColorStop(0, 'rgba(60, 60, 60, 0.95)');
        bodyGradient.addColorStop(1, 'rgba(40, 40, 40, 0.9)');
        ctx.fillStyle = bodyGradient;
        
        ctx.beginPath();
        ctx.arc(0, 0, size * 0.3, 0, Math.PI * 2);
        ctx.fill();
        
        // 机臂
        ctx.strokeStyle = 'rgba(50, 50, 50, 0.9)';
        ctx.lineWidth = size * 0.08;
        ctx.lineCap = 'round';
        
        // 绘制四个机臂
        const armPositions = [
            [size * 0.7, -size * 0.7],
            [-size * 0.7, -size * 0.7],
            [-size * 0.7, size * 0.7],
            [size * 0.7, size * 0.7]
        ];
        
        armPositions.forEach((pos, index) => {
            // 机臂
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(pos[0], pos[1]);
            ctx.stroke();
            
            // 电机
            ctx.fillStyle = 'rgba(80, 80, 80, 0.9)';
            ctx.beginPath();
            ctx.arc(pos[0], pos[1], size * 0.12, 0, Math.PI * 2);
            ctx.fill();
            
            // 旋翼
            ctx.save();
            ctx.translate(pos[0], pos[1]);
            ctx.rotate(Date.now() * 0.05 + index * Math.PI / 4);
            
            // 旋翼叶片
            ctx.strokeStyle = 'rgba(100, 100, 100, 0.3)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(-size * 0.35, 0);
            ctx.lineTo(size * 0.35, 0);
            ctx.moveTo(0, -size * 0.35);
            ctx.lineTo(0, size * 0.35);
            ctx.stroke();
            
            // 旋翼模糊效果（表示高速旋转）
            ctx.fillStyle = 'rgba(150, 150, 150, 0.1)';
            ctx.beginPath();
            ctx.arc(0, 0, size * 0.35, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
            
            // LED灯
            if (index < 2) {
                ctx.fillStyle = 'rgba(255, 0, 0, 0.8)';
            } else {
                ctx.fillStyle = 'rgba(0, 255, 0, 0.8)';
            }
            ctx.beginPath();
            ctx.arc(pos[0] * 0.8, pos[1] * 0.8, size * 0.03, 0, Math.PI * 2);
            ctx.fill();
        });
        
        // 相机云台
        ctx.fillStyle = 'rgba(100, 100, 100, 0.8)';
        ctx.beginPath();
        ctx.arc(0, size * 0.15, size * 0.08, 0, Math.PI * 2);
        ctx.fill();
        
        // 相机镜头
        ctx.fillStyle = 'rgba(30, 30, 30, 0.9)';
        ctx.beginPath();
        ctx.arc(0, size * 0.15, size * 0.05, 0, Math.PI * 2);
        ctx.fill();
        
        // 镜头反光
        ctx.fillStyle = 'rgba(200, 200, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(size * 0.01, size * 0.14, size * 0.02, 0, Math.PI * 2);
        ctx.fill();
        
        // 天线
        ctx.strokeStyle = 'rgba(100, 100, 100, 0.8)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -size * 0.3);
        ctx.lineTo(0, -size * 0.5);
        ctx.stroke();
        
        ctx.restore();
    }
    
    // 飞行器类
    class Aircraft {
        constructor(type) {
            this.type = aircraftTypes[type];
            this.reset();
            this.x = Math.random() * canvas.width;
            this.wobblePhase = Math.random() * Math.PI * 2;
        }
        
        reset() {
            const fromLeft = Math.random() > 0.5;
            this.x = fromLeft ? -100 : canvas.width + 100;
            this.y = Math.random() * canvas.height * 0.7 + canvas.height * 0.15;
            this.speed = (this.type.speed + (Math.random() - 0.5) * 0.5) * (fromLeft ? 1 : -1);
            this.size = this.type.size + Math.random() * 10 - 5;
            this.wobbleAmount = Math.random() * 1 + 0.5;
            this.wobbleSpeed = Math.random() * 0.015 + 0.005;
            this.time = Math.random() * Math.PI * 2;
            this.rotation = fromLeft ? 0 : Math.PI;
            
            // 高度层次（远近感）
            this.layer = Math.random();
            this.opacity = 0.2 + this.layer * 0.3; // 降低整体透明度，从0.4-0.9改为0.2-0.5
            this.actualSize = this.size * (0.4 + this.layer * 0.4); // 进一步缩小，从0.5-1改为0.4-0.8
        }
        
        update() {
            this.x += this.speed * (0.5 + this.layer * 0.5); // 远处的飞机移动更慢
            this.time += this.wobbleSpeed;
            this.y += Math.sin(this.time) * this.wobbleAmount;
            this.wobblePhase += 0.05;
            
            if ((this.speed > 0 && this.x > canvas.width + 100) ||
                (this.speed < 0 && this.x < -100)) {
                this.reset();
            }
        }
        
        draw() {
            ctx.save();
            ctx.globalAlpha = this.opacity;
            this.type.drawFunc(ctx, this.x, this.y, this.actualSize, this.rotation, this.wobblePhase);
            ctx.restore();
        }
    }
    
    // 创建飞行器（减少数量）
    const types = Object.keys(aircraftTypes);
    for (let i = 0; i < 6; i++) {  // 从12架减少到6架
        setTimeout(() => {
            const randomType = types[Math.floor(Math.random() * types.length)];
            aircraft.push(new Aircraft(randomType));
        }, i * 2000);  // 增加间隔时间，从1200ms改为2000ms
    }
    
    // 动画循环
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // 按层次排序绘制（远处的先画）
        aircraft.sort((a, b) => a.layer - b.layer);
        
        aircraft.forEach(craft => {
            craft.update();
            craft.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // 响应窗口变化
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// 导出函数
window.initRealisticAirplanes = initRealisticAirplanes;