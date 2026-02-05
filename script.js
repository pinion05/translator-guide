// ==================== //
// Tab Functionality //
// ==================== //

const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        const tabId = button.getAttribute('data-tab');
        
        // Remove active class from all buttons and contents
        tabButtons.forEach(btn => btn.classList.remove('active'));
        tabContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        button.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
});

// ==================== //
// Navigation Scroll Effect //
// ==================== //

const navbar = document.getElementById('navbar');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    lastScrollY = window.scrollY;
});

// ==================== //
// Copy Button Functionality //
// ==================== //

const copyButtons = document.querySelectorAll('.copy-btn');

const codeMap = {
    'install1': 'curl -fsSL https://claude.ai/install.sh | bash',
    'install2': 'irm https://claude.ai/install.ps1 | iex',
    'install3': 'curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd',
    'install4': 'claude --version',
    'install5': 'claude',
    'install6a': 'export ANTHROPIC_API_KEY="sk-ant-실제키를여기에입력"',
    'install6b': '{\\n  "env": {\\n    "ANTHROPIC_API_KEY": "sk-ant-실제키를여기에입력"\\n  }\\n}',
    'glm1': 'curl -O "https://cdn.bigmodel.cn/install/claude_code_zai_env.sh" && bash ./claude_code_zai_env.sh',
    'glm2': '{\\n  "env": {\\n    "ANTHROPIC_AUTH_TOKEN": "발급받은GLM_API키를여기에입력",\\n    "ANTHROPIC_BASE_URL": "https://api.z.ai/api/anthropic",\\n    "API_TIMEOUT_MS": "3000000"\\n  }\\n}',
    'glm3': '{\\n  "env": {\\n    "ANTHROPIC_AUTH_TOKEN": "발급받은GLM_API키를여기에입력",\\n    "ANTHROPIC_BASE_URL": "https://api.z.ai/api/anthropic",\\n    "ANTHROPIC_DEFAULT_HAIKU_MODEL": "glm-4.5-air",\\n    "ANTHROPIC_DEFAULT_SONNET_MODEL": "glm-4.7",\\n    "ANTHROPIC_DEFAULT_OPUS_MODEL": "glm-4.7"\\n  }\\n}',
    'glm4': 'claude',
    'skill1': 'mkdir -p ~/.claude/skills/hello-world\\ncd ~/.claude/skills/hello-world',
    'skill2': '---\\nname: hello-world\\ndescription: A simple skill that prints "Hello, World!" message. Use this as a template for creating new skills. Trigger phrases: "say hello", "hello world", "test skill".\\nmetadata:\\n  author: Your Name\\n  version: 1.0.0\\n  category: example\\n  tags: [tutorial, beginner, template]\\n---\\n\\n# Hello World Skill\\n\\n가장 간단한 Skill 예제입니다...',
    'skill3a': 'mkdir -p ~/.claude/skills/hello-world/scripts',
    'skill3b': '#!/bin/bash\\n\\n# Hello World Skill Script\\n# 이것은 Hello World Skill의 실행 스크립트입니다.\\n\\necho "🎉 Hello, World!"',
    'skill3c': 'chmod +x ~/.claude/skills/hello-world/scripts/hello.sh',
    'skill4': '~/.claude/skills/hello-world/scripts/hello.sh',
    'skill5a': 'claude'
};

copyButtons.forEach(button => {
    button.addEventListener('click', async () => {
        const codeId = button.getAttribute('data-code');
        let codeToCopy = codeMap[codeId] || '';
        
        // If not in map, try to get from code block
        if (!codeToCopy) {
            const codeBlock = button.closest('.code-block').querySelector('code');
            if (codeBlock) {
                codeToCopy = codeBlock.textContent;
            }
        }

        if (codeToCopy) {
            try {
                await navigator.clipboard.writeText(codeToCopy);

                // Visual feedback
                button.textContent = '복사됨!';
                button.classList.add('copied');

                // Reset after 2 seconds
                setTimeout(() => {
                    button.textContent = '복사';
                    button.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('복사 실패:', err);
                button.textContent = '실패';
                setTimeout(() => {
                    button.textContent = '복사';
                }, 2000);
            }
        }
    });
});

// ==================== //
// Smooth Scroll for Navigation Links //
// ==================== //

const navLinks = document.querySelectorAll('.nav-link');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for sticky navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== //
// Intersection Observer for Animations //
// ==================== //

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
const animatedElements = document.querySelectorAll(
    '.card, .step, .skill-card, .benefit-card, .analogy-card, .comparison-item, .tip-card'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==================== //
// Active Navigation Link //
// ==================== //

const sections = document.querySelectorAll('.section');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, { threshold: 0.3 });

sections.forEach(section => {
    if (section.id) {
        sectionObserver.observe(section);
    }
});

// ==================== //
// Reading Progress Indicator //
// ==================== //

const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
    z-index: 9999;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + '%';
});

// ==================== //
// Keyboard Shortcuts //
// ==================== //

document.addEventListener('keydown', (e) => {
    // Press '1'-'4' to jump to sections
    if (e.key >= '1' && e.key <= '4') {
        const sectionNum = e.key;
        const targetSection = document.querySelector(`#section-${sectionNum}`);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    // Press 'H' to go to hero
    if (e.key.toLowerCase() === 'h' && !e.ctrlKey && !e.metaKey) {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

// ==================== //
// Initialize on DOM ready //
// ==================== //

document.addEventListener('DOMContentLoaded', () => {
    console.log('📚 Claude Code + GLM Coding Plan 가이드가 로드되었습니다.');
    console.log('행복한 코딩 되세요!');
});

console.log('✅ 모든 스크립트가 로드되었습니다.');
