// 塔罗牌数据库 - 包含所有78张塔罗牌的详细信息
const tarotCards = {
    // 大阿卡那牌 (22张)
    major: [
        {
            id: 0,
            name: "愚者",
            name_en: "The Fool",
            upright: {
                meaning: "新的开始、冒险、自由、无限可能、纯真、信任",
                description: "愚者代表着新的旅程和冒险的开始。这张牌鼓励你保持开放的心态，相信自己的直觉，勇敢地踏上未知的道路。它象征着无限的可能性和对生活的热情。",
                advice: "现在是时候放下顾虑，相信自己的直觉，勇敢地追求梦想。不要害怕未知，新的开始往往带来意想不到的收获。",
                career: "可能会有新的工作机会或职业转变，保持开放的心态接受新的挑战。",
                love: "新的恋情可能出现，或者现有的关系需要更多的冒险和新鲜感。",
                health: "精神状态良好，适合尝试新的健康习惯或运动方式。"
            },
            reversed: {
                meaning: "鲁莽、不负责任、风险、愚蠢的决定、缺乏方向",
                description: "逆位的愚者提醒你可能过于冲动或缺乏计划。你可能在逃避责任或做出不明智的决定。需要重新评估你的选择和方向。",
                advice: "在采取行动前仔细考虑后果，避免鲁莽的决定。制定明确的计划，不要盲目冒险。",
                career: "工作中可能缺乏方向或计划，需要重新评估职业目标。",
                love: "关系中可能存在不负责任的行为，需要更成熟的态度。",
                health: "注意安全，避免冒险行为，保持理智的判断。"
            }
        },
        {
            id: 1,
            name: "魔术师",
            name_en: "The Magician",
            upright: {
                meaning: "创造力、技能、意志力、专注、资源利用",
                description: "魔术师代表着创造力和将想法变为现实的能力。你拥有所有必要的工具和资源来实现目标，关键在于如何有效地运用它们。",
                advice: "相信自己的能力，运用你的技能和资源来实现目标。保持专注和决心，你能够创造奇迹。",
                career: "你的专业技能和创造力将在工作中得到认可，适合开展新项目。",
                love: "在关系中展现真实的自我，用创意和热情来丰富感情生活。",
                health: "良好的精神状态，适合学习新的健康知识或治疗方法。"
            },
            reversed: {
                meaning: "操纵、欺骗、未使用的潜力、缺乏专注",
                description: "逆位的魔术师暗示你可能在浪费自己的才能，或者使用不正当的手段。缺乏专注和方向，需要重新连接内在的力量。",
                advice: "诚实地评估自己的能力和资源，避免操纵或欺骗。重新聚焦你的能量和目标。",
                career: "可能在工作中有不正当行为，或者未能充分发挥潜力。",
                love: "关系中可能存在欺骗或不真诚，需要重新建立信任。",
                health: "可能忽视健康问题，需要更负责任的对待自己的身体。"
            }
        },
        // 其他大阿卡那牌...
    ],
    
    // 小阿卡那牌 - 权杖组
    wands: [
        {
            id: 23,
            name: "权杖王牌",
            name_en: "Ace of Wands",
            upright: {
                meaning: "新的开始、灵感、创造力、激情、机会",
                description: "权杖王牌代表着新的创意项目或事业的开始。这是一个充满激情和能量的时刻，新的机会正在向你招手。",
                advice: "抓住这个机会，跟随你的激情和灵感。现在是开始新项目或追求梦想的绝佳时机。",
                career: "新的职业机会或创意项目即将出现，充满发展潜力。",
                love: "新的恋情或感情中的新阶段，充满激情和活力。",
                health: "精力充沛，适合开始新的健身计划或健康习惯。"
            },
            reversed: {
                meaning: "延迟、错失机会、缺乏激情、创意阻塞",
                description: "逆位的权杖王牌暗示机会可能被错过或延迟。缺乏激情和动力，创意可能受阻。",
                advice: "重新点燃你的激情，不要错过出现的机会。克服内心的阻碍，勇敢追求目标。",
                career: "可能错过职业机会，或者项目进展缓慢。",
                love: "感情中缺乏激情，需要重新点燃爱的火焰。",
                health: "精力不足，需要调整生活方式来恢复活力。"
            }
        },
        // 其他权杖牌...
    ],
    
    // 小阿卡那牌 - 圣杯组
    cups: [
        {
            id: 37,
            name: "圣杯王牌",
            name_en: "Ace of Cups",
            upright: {
                meaning: "新的感情、情感满足、直觉、爱、喜悦",
                description: "圣杯王牌代表着新的情感开始和情感的丰盈。这是一个充满爱、喜悦和情感满足的时刻。",
                advice: "敞开心扉接受爱和情感上的滋养。相信你的直觉，让情感自然流动。",
                career: "工作带来情感满足，或者与同事关系融洽。",
                love: "新的恋情或感情中的新阶段，充满爱和情感连接。",
                health: "情感健康良好，内心平静和谐。"
            },
            reversed: {
                meaning: "情感阻塞、心碎、情感不平衡、拒绝爱",
                description: "逆位的圣杯王牌暗示情感上的阻塞或拒绝。可能经历心碎或情感上的不平衡。",
                advice: "面对和处理情感问题，不要压抑自己的感受。学习接受和给予爱。",
                career: "工作中可能缺乏情感满足，或者人际关系紧张。",
                love: "感情中可能存在障碍或拒绝，需要沟通和理解。",
                health: "情感压力可能影响身体健康，需要关注情绪健康。"
            }
        },
        // 其他圣杯牌...
    ],
    
    // 小阿卡那牌 - 宝剑组
    swords: [
        {
            id: 51,
            name: "宝剑王牌",
            name_en: "Ace of Swords",
            upright: {
                meaning: "突破、清晰、真理、智力胜利、新的想法",
                description: "宝剑王牌代表着智力上的突破和清晰的思维。真理将被揭示，新的想法和见解将带来胜利。",
                advice: "相信你的直觉和理性思维，真理终将获胜。用清晰的思维来解决问题。",
                career: "智力上的突破将带来职业成功，适合做出重要决策。",
                love: "在感情中需要清晰的沟通和诚实，避免误解。",
                health: "精神状态清晰，适合处理复杂的健康问题。"
            },
            reversed: {
                meaning: "混乱、误解、滥用权力、智力阻塞",
                description: "逆位的宝剑王牌暗示思维混乱和误解。可能滥用智力权力或遇到智力上的阻碍。",
                advice: "避免仓促下结论，仔细思考后再做决定。澄清误解，寻求真相。",
                career: "工作中可能存在沟通问题或决策失误。",
                love: "感情中可能存在误解或不诚实的沟通。",
                health: "精神压力可能影响判断力，需要放松和清晰思考。"
            }
        },
        // 其他宝剑牌...
    ],
    
    // 小阿卡那牌 - 星币组
    pentacles: [
        {
            id: 65,
            name: "星币王牌",
            name_en: "Ace of Pentacles",
            upright: {
                meaning: "新的财富机会、物质丰盛、稳定、投资机会",
                description: "星币王牌代表着新的物质机会和财务上的丰盛。这是一个稳定和安全的开始，适合投资和积累财富。",
                advice: "抓住出现的财务机会，但要做明智的投资。建立稳定的物质基础。",
                career: "新的工作机会或财务增长，职业稳定发展。",
                love: "关系中提供安全感和稳定性，物质基础稳固。",
                health: "身体健康，物质条件支持良好的生活方式。"
            },
            reversed: {
                meaning: "错失机会、财务损失、不稳定、缺乏规划",
                description: "逆位的星币王牌暗示可能错过财务机会或遭遇损失。缺乏稳定性和规划。",
                advice: "重新评估财务状况，制定明确的财务计划。避免冒险的投资。",
                career: "工作中可能缺乏稳定性或错过晋升机会。",
                love: "关系中可能缺乏物质安全感，需要重新建立稳定。",
                health: "可能忽视身体健康，需要更好的自我照顾。"
            }
        },
        // 其他星币牌...
    ]
};

// 牌阵配置
const spreads = {
    'celtic-cross': {
        name: '凯尔特十字',
        positions: [
            '当前状况',
            '挑战',
            '基础',
            '过去',
            '目标',
            '近期未来',
            '自我态度',
            '环境因素',
            '希望与恐惧',
            '最终结果'
        ],
        description: '最全面的牌阵，提供深度的综合分析'
    },
    'three-cards': {
        name: '三张牌',
        positions: ['过去', '现在', '未来'],
        description: '简单明了的时间线分析'
    },
    'relationship': {
        name: '关系牌阵',
        positions: [
            '你的状态',
            '对方的状态',
            '关系现状',
            '挑战',
            '潜力',
            '建议'
        ],
        description: '专门用于感情关系分析的牌阵'
    },
    'career-path': {
        name: '事业道路牌阵',
        positions: [
            '当前职业状况',
            '优势',
            '挑战',
            '机会',
            '建议',
            '未来发展方向'
        ],
        description: '专注于事业发展的专业分析'
    },
    'single-card': {
        name: '单张牌指引',
        positions: ['今日指引'],
        description: '简单的每日指引或快速建议'
    }
};

// 问题类型映射
const questionTypes = {
    'career': '事业发展',
    'love': '感情婚姻', 
    'wealth': '财运投资',
    'health': '健康养生',
    'general': '综合运势',
    'decision': '重要决策'
};

// 初始化函数
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    setupCardPreviews();
});

// 初始化表单
function initializeForm() {
    const form = document.getElementById('fortuneForm');
    form.addEventListener('submit', handleFormSubmit);
    
    // 设置最小日期为100年前
    const birthdateInput = document.getElementById('birthdate');
    const minDate = new Date();
    minDate.setFullYear(minDate.getFullYear() - 100);
    birthdateInput.min = minDate.toISOString().split('T')[0];
    
    // 设置最大日期为今天
    const maxDate = new Date().toISOString().split('T')[0];
    birthdateInput.max = maxDate;
}

// 设置卡片预览交互
function setupCardPreviews() {
    const cardPreviews = document.querySelectorAll('.card-preview');
    cardPreviews.forEach(card => {
        card.addEventListener('click', () => {
            const cardName = card.getAttribute('data-card');
            showCardInfo(cardName);
        });
    });
}

// 显示卡片信息
function showCardInfo(cardName) {
    // 这里可以扩展为显示具体卡片信息的模态框
    alert(`您点击了${cardName}牌，这是塔罗牌中的重要牌之一。`);
}

// 处理表单提交
function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const userData = {
        name: formData.get('name'),
        birthdate: formData.get('birthdate'),
        gender: formData.get('gender'),
        questionType: formData.get('question-type'),
        question: formData.get('question'),
        spreadType: formData.get('spread-type')
    };
    
    // 验证表单
    if (validateForm(userData)) {
        startReading(userData);
    }
}

// 验证表单数据
function validateForm(data) {
    if (!data.name || !data.birthdate || !data.gender || !data.questionType || !data.question || !data.spreadType) {
        alert('请填写所有必填字段');
        return false;
    }
    
    // 验证姓名长度
    if (data.name.length < 2) {
        alert('请输入有效的姓名');
        return false;
    }
    
    // 验证问题描述长度
    if (data.question.length < 10) {
        alert('请更详细地描述您的问题');
        return false;
    }
    
    return true;
}

// 开始塔罗牌解读
function startReading(userData) {
    const submitBtn = document.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    submitBtn.innerHTML = '<span class="loading-spinner"></span>正在解读中...';
    
    // 模拟读取过程
    setTimeout(() => {
        const reading = generateReading(userData);
        displayReading(reading, userData);
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.innerHTML = '<i class="fas fa-magic"></i> 开始塔罗牌解读';
    }, 2000);
}

// 生成塔罗牌解读
function generateReading(userData) {
    const spread = spreads[userData.spreadType];
    const cards = [];
    
    // 根据牌阵类型抽取相应数量的牌
    for (let i = 0; i < spread.positions.length; i++) {
        const card = drawRandomCard();
        cards.push({
            position: spread.positions[i],
            card: card,
            orientation: Math.random() > 0.3 ? 'upright' : 'reversed' // 30%几率逆位
        });
    }
    
    return {
        user: userData,
        spread: spread,
        cards: cards,
        timestamp: new Date().toISOString(),
        overallAnalysis: generateOverallAnalysis(cards, userData)
    };
}

// 随机抽取一张牌
function drawRandomCard() {
    // 合并所有牌组
    const allCards = [
        ...tarotCards.major,
        ...tarotCards.wands,
        ...tarotCards.cups,
        ...tarotCards.swords,
        ...tarotCards.pentacles
    ];
    
    // 随机选择一张牌
    const randomIndex = Math.floor(Math.random() * allCards.length);
    return allCards[randomIndex];
}

// 生成整体分析
function generateOverallAnalysis(cards, userData) {
    const questionType = questionTypes[userData.questionType];
    let analysis = `尊敬的${userData.name}，根据您的${questionType}问题，塔罗牌为您揭示了以下深度的命运分析：\n\n`;
    
    // 根据问题类型生成特定的分析
    switch(userData.questionType) {
        case 'career':
            analysis += generateCareerAnalysis(cards);
            break;
        case 'love':
            analysis += generateLoveAnalysis(cards);
            break;
        case 'wealth':
            analysis += generateWealthAnalysis(cards);
            break;
        case 'health':
            analysis += generateHealthAnalysis(cards);
            break;
        case 'decision':
            analysis += generateDecisionAnalysis(cards, userData.question);
            break;
        default:
            analysis += generateGeneralAnalysis(cards);
    }
    
    // 添加建议和总结
    analysis += `\n${generateAdviceAndConclusion(cards)}`;
    
    return analysis;
}

// 生成事业分析
function generateCareerAnalysis(cards) {
    let analysis = "【事业运势深度分析】\n";
    analysis += "从牌阵来看，您的事业发展呈现出以下特点：\n\n";
    
    cards.forEach(cardData => {
        const card = cardData.card;
        const orientation = cardData.orientation;
        const meaning = orientation === 'upright' ? card.upright : card.reversed;
        
        analysis += `● ${cardData.position}：${card.name}牌（${orientation === 'upright' ? '正位' : '逆位'}）\n`;
        analysis += `  意义：${meaning.meaning}\n`;
        analysis += `  事业解读：${meaning.career}\n\n`;
    });
    
    return analysis;
}

// 生成感情分析
function generateLoveAnalysis(cards) {
    let analysis = "【感情婚姻深度分析】\n";
    analysis += "感情世界中的能量流动显示：\n\n";
    
    cards.forEach(cardData => {
        const card = cardData.card;
        const orientation = cardData.orientation;
        const meaning = orientation === 'upright' ? card.upright : card.reversed;
        
        analysis += `● ${cardData.position}：${card.name}牌（${orientation === 'upright' ? '正位' : '逆位'}）\n`;
        analysis += `  情感意义：${meaning.meaning}\n`;
        analysis += `  感情解读：${meaning.love}\n\n`;
    });
    
    return analysis;
}

// 生成财运分析
function generateWealthAnalysis(cards) {
    let analysis = "【财运投资深度分析】\n";
    analysis += "财务能量的流动揭示：\n\n";
    
    cards.forEach(cardData => {
        const card = cardData.card;
        const orientation = cardData.orientation;
        const meaning = orientation === 'upright' ? card.upright : card.reversed;
        
        analysis += `● ${cardData.position}：${card.name}牌（${orientation === 'upright' ? '正位' : '逆位'}）\n`;
        analysis += `  财富意义：${meaning.meaning}\n`;
        if (meaning.career && meaning.career.includes('财务') || meaning.career && meaning.career.includes('财富')) {
            analysis += `  财运解读：${meaning.career}\n\n`;
        } else {
            analysis += `  综合解读：这张牌在财运方面提示${meaning.advice}\n\n`;
        }
    });
    
    return analysis;
}

// 生成健康分析
function generateHealthAnalysis(cards) {
    let analysis = "【健康养生深度分析】\n";
    analysis += "身心健康的状态显示：\n\n";
    
    cards.forEach(cardData => {
        const card = cardData.card;
        const orientation = cardData.orientation;
        const meaning = orientation === 'upright' ? card.upright : card.reversed;
        
        analysis += `● ${cardData.position}：${card.name}牌（${orientation === 'upright' ? '正位' : '逆位'}）\n`;
        analysis += `  健康意义：${meaning.meaning}\n`;
        analysis += `  健康解读：${meaning.health}\n\n`;
    });
    
    return analysis;
}

// 生成决策分析
function generateDecisionAnalysis(cards, question) {
    let analysis = "【重要决策深度分析】\n";
    analysis += `针对您关于"${question}"的决策问题，塔罗牌提供以下洞察：\n\n`;
    
    cards.forEach(cardData => {
        const card = cardData.card;
        const orientation = cardData.orientation;
        const meaning = orientation === 'upright' ? card.upright : card.reversed;
        
        analysis += `● ${cardData.position}：${card.name}牌（${orientation === 'upright' ? '正位' : '逆位'}）\n`;
        analysis += `  决策意义：${meaning.meaning}\n`;
        analysis += `  建议：${meaning.advice}\n\n`;
    });
    
    return analysis;
}

// 生成综合运势分析
function generateGeneralAnalysis(cards) {
    let analysis = "【综合运势深度分析】\n";
    analysis += "您当前的生命能量和运势走向显示：\n\n";
    
    cards.forEach(cardData => {
        const card = cardData.card;
        const orientation = cardData.orientation;
        const meaning = orientation === 'upright' ? card.upright : card.reversed;
        
        analysis += `● ${cardData.position}：${card.name}牌（${orientation === 'upright' ? '正位' : '逆位'}）\n`;
        analysis += `  综合意义：${meaning.meaning}\n`;
        analysis += `  详细解读：${meaning.description}\n\n`;
    });
    
    return analysis;
}

// 生成建议和总结
function generateAdviceAndConclusion(cards) {
    let advice = "【塔罗牌建议与总结】\n\n";
    
    // 根据牌阵中的牌生成综合建议
    const positiveCards = cards.filter(card => card.orientation === 'upright').length;
    const negativeCards = cards.filter(card => card.orientation === 'reversed').length;
    
    if (positiveCards > negativeCards) {
        advice += "🌟 整体运势偏向积极，多数牌显示正位能量。这表明您当前的生命能量较为顺畅，机会多于挑战。\n\n";
    } else if (negativeCards > positiveCards) {
        advice += "⚠️ 整体运势需要谨慎，逆位牌较多提示需要注意某些方面的调整。但这不代表坏消息，而是提醒您需要更多的觉察和调整。\n\n";
    } else {
        advice += "⚖️ 能量平衡，正逆位牌数量相当。这表明您正处于一个需要平衡和整合的时期。\n\n";
    }
    
    // 根据具体牌给出建议
    advice += "具体建议：\n";
    cards.forEach(cardData => {
        const meaning = cardData.orientation === 'upright' ? cardData.card.upright : cardData.card.reversed;
        advice += `● ${cardData.position}方面：${meaning.advice}\n`;
    });
    
    advice += "\n💫 最终建议：\n";
    advice += "塔罗牌是您内心的镜子，它所揭示的信息需要结合您的实际情况来理解。\n";
    advice += "记住：您拥有改变命运的力量，塔罗牌只是为您提供指引和洞察。\n";
    advice += "相信自己的直觉，做出符合内心真实需求的选择。\n\n";
    
    advice += "📅 本次解读时间：" + new Date().toLocaleString('zh-CN') + "\n";
    advice += "愿塔罗牌的智慧为您带来光明和指引！✨";
    
    return advice;
}

// 显示解读结果
function displayReading(reading, userData) {
    // 创建结果模态框
    const modal = document.createElement('div');
    modal.className = 'reading-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>🔮 塔罗牌解读结果</h2>
                <button class="close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <div class="user-info">
                    <h3>👤 求问者信息</h3>
                    <p>姓名：${reading.user.name}</p>
                    <p>出生日期：${reading.user.birthdate}</p>
                    <p>性别：${reading.user.gender === 'male' ? '男' : '女'}</p>
                    <p>问题类型：${questionTypes[reading.user.questionType]}</p>
                </div>
                
                <div class="spread-info">
                    <h3>🎴 使用牌阵：${reading.spread.name}</h3>
                    <p>${reading.spread.description}</p>
                </div>
                
                <div class="cards-display">
                    <h3>🃏 抽牌结果</h3>
                    ${generateCardsHTML(reading.cards)}
                </div>
                
                <div class="analysis-result">
                    <h3>📖 详细解读</h3>
                    <div class="analysis-text">
                        ${formatAnalysisText(reading.overallAnalysis)}
                    </div>
                </div>
                
                <div class="action-buttons">
                    <button class="btn-print" onclick="window.print()">🖨️ 打印解读</button>
                    <button class="btn-save" onclick="saveReading()">💾 保存结果</button>
                    <button class="btn-share" onclick="shareReading()">📤 分享</button>
                </div>
            </div>
        </div>
    `;
    
    // 添加到页面
    document.body.appendChild(modal);
    
    // 添加样式
    const style = document.createElement('style');
    style.textContent = `
        .reading-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            animation: fadeIn 0.3s ease;
        }
        
        .modal-content {
            background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
            border-radius: 20px;
            padding: 2rem;
            max-width: 90%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
            border: 2px solid #f39c12;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            border-bottom: 2px solid #f39c12;
            padding-bottom: 1rem;
        }
        
        .modal-header h2 {
            color: #f39c12;
            margin: 0;
        }
        
        .close-btn {
            background: none;
            border: none;
            color: #f39c12;
            font-size: 2rem;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-body {
            color: #ecf0f1;
        }
        
        .user-info, .spread-info, .cards-display, .analysis-result {
            margin-bottom: 2rem;
            padding: 1.5rem;
            background: rgba(52, 73, 94, 0.5);
            border-radius: 10px;
            border-left: 4px solid #f39c12;
        }
        
        .user-info h3, .spread-info h3, .cards-display h3, .analysis-result h3 {
            color: #f39c12;
            margin-top: 0;
            margin-bottom: 1rem;
        }
        
        .cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .card-item {
            background: rgba(44, 62, 80, 0.8);
            padding: 1rem;
            border-radius: 10px;
            text-align: center;
            border: 2px solid #f39c12;
        }
        
        .card-name {
            font-weight: bold;
            color: #f39c12;
            margin-bottom: 0.5rem;
        }
        
        .card-position {
            font-size: 0.9rem;
            color: #bdc3c7;
            margin-bottom: 0.5rem;
        }
        
        .card-orientation {
            display: inline-block;
            padding: 0.2rem 0.5rem;
            border-radius: 15px;
            font-size: 0.8rem;
            margin-bottom: 0.5rem;
        }
        
        .upright {
            background: #27ae60;
            color: white;
        }
        
        .reversed {
            background: #e74c3c;
            color: white;
        }
        
        .analysis-text {
            white-space: pre-wrap;
            line-height: 1.8;
            font-size: 1.1rem;
        }
        
        .action-buttons {
            display: flex;
            gap: 1rem;
            justify-content: center;
            flex-wrap: wrap;
        }
        
        .btn-print, .btn-save, .btn-share {
            padding: 0.8rem 1.5rem;
            border: none;
            border-radius: 8px;
            background: linear-gradient(135deg, #f39c12, #e67e22);
            color: white;
            cursor: pointer;
            font-weight: 500;
            transition: all 0.3s ease;
        }
        
        .btn-print:hover, .btn-save:hover, .btn-share:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(243, 156, 18, 0.4);
        }
        
        @media (max-width: 768px) {
            .modal-content {
                padding: 1rem;
                max-width: 95%;
            }
            
            .cards-grid {
                grid-template-columns: 1fr;
            }
            
            .action-buttons {
                flex-direction: column;
            }
        }
    `;
    document.head.appendChild(style);
    
    // 关闭按钮事件
    modal.querySelector('.close-btn').addEventListener('click', () => {
        document.body.removeChild(modal);
        document.head.removeChild(style);
    });
    
    // 点击模态框外部关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
            document.head.removeChild(style);
        }
    });
}

// 生成卡片显示的HTML
function generateCardsHTML(cards) {
    let html = '<div class="cards-grid">';
    
    cards.forEach(cardData => {
        const orientationClass = cardData.orientation === 'upright' ? 'upright' : 'reversed';
        const orientationText = cardData.orientation === 'upright' ? '正位' : '逆位';
        
        html += `
            <div class="card-item">
                <div class="card-name">${cardData.card.name}</div>
                <div class="card-position">${cardData.position}</div>
                <span class="card-orientation ${orientationClass}">${orientationText}</span>
                <div class="card-meaning">${cardData.orientation === 'upright' ? cardData.card.upright.meaning : cardData.card.reversed.meaning}</div>
            </div>
        `;
    });
    
    html += '</div>';
    return html;
}

// 格式化分析文本
function formatAnalysisText(text) {
    // 将文本中的换行符转换为HTML换行
    return text.replace(/\n/g, '<br>');
}

// 保存解读结果
function saveReading() {
    const analysisText = document.querySelector('.analysis-text').textContent;
    const blob = new Blob([analysisText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `塔罗牌解读_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    
    URL.revokeObjectURL(url);
    alert('解读结果已保存！');
}

// 分享解读结果
function shareReading() {
    if (navigator.share) {
        const analysisText = document.querySelector('.analysis-text').textContent;
        navigator.share({
            title: '塔罗牌解读结果',
            text: analysisText.substring(0, 100) + '...',
            url: window.location.href
        }).catch(() => {
            alert('分享失败，请手动复制文本分享。');
        });
    } else {
        alert('您的浏览器不支持分享功能，请手动复制文本分享。');
    }
}

// 添加更多塔罗牌数据（示例）
function addMoreTarotCards() {
    // 这里可以继续添加更多的塔罗牌数据
    // 为了简洁，这里只展示了部分牌，实际应用中应该包含完整的78张牌
}

// 初始化更多功能
function initAdditionalFeatures() {
    // 可以在这里添加更多的交互功能
    console.log('塔罗牌算命系统初始化完成');
}

// 调用初始化
initAdditionalFeatures();
