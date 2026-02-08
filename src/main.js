// 弹窗功能实现
const chinaModal = document.getElementById('china-modal');
const officialModal = document.getElementById('official-modal');
const chinaYesBtn = document.getElementById('china-yes');
const chinaNoBtn = document.getElementById('china-no');
const officialYesBtn = document.getElementById('official-yes');
const officialNoBtn = document.getElementById('official-no');

// 显示中国版弹窗
setTimeout(() => {
  chinaModal.style.display = 'flex';
}, 2000);

// 中国版弹窗按钮事件
chinaYesBtn.addEventListener('click', () => {
  window.open('https://www.minecraft.net/zh-hans', '_blank');
  chinaModal.style.display = 'none';
  // 显示官方版弹窗
  setTimeout(() => {
    officialModal.style.display = 'flex';
  }, 1000);
});

chinaNoBtn.addEventListener('click', () => {
  chinaModal.style.display = 'none';
  // 显示官方版弹窗
  setTimeout(() => {
    officialModal.style.display = 'flex';
  }, 1000);
});

// 官方版弹窗按钮事件
officialYesBtn.addEventListener('click', () => {
  window.open('https://www.minecraft.net', '_blank');
  officialModal.style.display = 'none';
});

officialNoBtn.addEventListener('click', () => {
  officialModal.style.display = 'none';
});

// 平滑滚动效果
const smoothScroll = () => {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ 
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
};

// 导航栏滚动效果
const navbarScrollEffect = () => {
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.backgroundColor = 'rgba(17, 17, 17, 0.95)';
      navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.5)';
    } else {
      navbar.style.backgroundColor = '#111';
      navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.5)';
    }
  });
};

// 游戏版本卡片动画
const versionCardAnimation = () => {
  const cards = document.querySelectorAll('.version-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
      }
    });
  }, { threshold: 0.1 });
  
  cards.forEach(card => {
    observer.observe(card);
  });
};

// 社区链接动画
const communityLinkAnimation = () => {
  const links = document.querySelectorAll('.community-link');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
      }
    });
  }, { threshold: 0.1 });
  
  links.forEach(link => {
    observer.observe(link);
  });
};

// 初始化函数
const init = () => {
  smoothScroll();
  navbarScrollEffect();
  versionCardAnimation();
  communityLinkAnimation();
};

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);
