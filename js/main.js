document.addEventListener('DOMContentLoaded', function() {
    // 主题切换功能
    const themeToggle = document.querySelector('.logo');
    const body = document.body;
    let isModernTheme = false;
    
    // 检查本地存储中的主题设置
    if (localStorage.getItem('theme') === 'modern') {
        body.classList.add('modern-theme');
        updateThemeElements('现代');
        isModernTheme = true;
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 切换主题
            isModernTheme = !isModernTheme;
            
            if (isModernTheme) {
                body.classList.add('modern-theme');
                localStorage.setItem('theme', 'modern');
                updateThemeElements('现代');
            } else {
                body.classList.remove('modern-theme');
                localStorage.setItem('theme', 'ancient');
                updateThemeElements('古原');
            }
        });
    }
    
    // 更新主题相关元素
    function updateThemeElements(themeName) {
        // 检查当前页面是否在子目录中
        const isSubPage = window.location.pathname.includes('/pages/');
        const imgPath = isSubPage ? '../images/' : 'images/';
        
        // 更新所有页面上的logo图标
        const logoElements = document.querySelectorAll('.logo');
        logoElements.forEach(logo => {
            const logoImg = logo.querySelector('.theme-icon');
            if (logoImg) {
                logoImg.src = themeName === '古原' ? `${imgPath}guyuan.png` : `${imgPath}xiandai.png`;
                logoImg.alt = themeName;
            }
        });
        
        // 更新首页的站点名称（如果存在）
        const siteName = document.querySelector('.site-name');
        if (siteName) {
            siteName.textContent = themeName;
        }
        
        // 更新自设图标
        const zisheIcons = document.querySelectorAll('.zishe-icon');
        zisheIcons.forEach(icon => {
            icon.src = themeName === '古原' ? `${imgPath}zishehei.png` : `${imgPath}zishe.png`;
        });
        
        // 更新页面标题
        const titlePrefix = themeName === '古原' ? '古原' : '现代';
        document.title = document.title.replace(/^古原|^现代/, titlePrefix);
        
        // 切换内容显示
        toggleContentByTheme(themeName);
    }
    
    // 根据主题切换内容显示
    function toggleContentByTheme(themeName) {
        // 隐藏所有内容
        const ancientContents = document.querySelectorAll('.ancient-content');
        const modernContents = document.querySelectorAll('.modern-content');
        
        if (themeName === '古原') {
            // 显示古原内容，隐藏现代内容
            ancientContents.forEach(content => {
                content.style.display = 'block'; // 使用block以保持竖向排列
            });
            modernContents.forEach(content => {
                content.style.display = 'none';
            });
        } else {
            // 显示现代内容，隐藏古原内容
            ancientContents.forEach(content => {
                content.style.display = 'none';
            });
            modernContents.forEach(content => {
                content.style.display = 'block'; // 修改为block以保持竖向排列
            });
        }
    }
    

    // 水墨动态背景效果
    const inkBackground = document.querySelector('.ink-background');
    const inkAnimation = document.querySelector('.ink-animation');
    
    if (inkBackground && inkAnimation) {
        document.addEventListener('mousemove', function(e) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            inkAnimation.style.transform = `translate(${x * 20}px, ${y * 20}px) scale(1.05)`;
        });
    }

    // 世界观页面交互
    const loreGridItems = document.querySelectorAll('.lore-grid-item');
    const loreDetails = document.querySelectorAll('.lore-detail');
    
    if (loreGridItems.length > 0 && loreDetails.length > 0) {
        loreGridItems.forEach((item, index) => {
            item.addEventListener('click', function() {
                // 隐藏所有详情
                loreDetails.forEach(detail => {
                    detail.classList.remove('active');
                });
                
                // 显示当前详情
                if (loreDetails[index]) {
                    loreDetails[index].classList.add('active');
                }
            });
        });
    }

    // 人物页面交互
    const characterCards = document.querySelectorAll('.character-card');
    const characterDetail = document.querySelector('.character-detail');
    const characterDetailClose = document.querySelector('.character-detail-close');
    
    if (characterCards.length > 0 && characterDetail) {
        characterCards.forEach(card => {
            card.addEventListener('click', function() {
                // 获取角色数据
                const name = this.getAttribute('data-name');
                const image = this.getAttribute('data-image');
                const status = this.getAttribute('data-status');
                const story = this.getAttribute('data-story');
                
                // 更新详情内容
                document.querySelector('.character-detail-name').textContent = name;
                document.querySelector('.character-detail-status').textContent = status;
                document.querySelector('.character-detail-image').style.backgroundImage = `url(${image})`;
                document.querySelector('.character-detail-story').textContent = story;
                
                // 显示详情
                characterDetail.classList.add('active');
            });
        });
        
        if (characterDetailClose) {
            characterDetailClose.addEventListener('click', function() {
                characterDetail.classList.remove('active');
            });
        }
    }

    // 故事页面交互 - 弹出式章节内容
    const chapterItems = document.querySelectorAll('.chapter-item');
    const chapterModal = document.getElementById('chapterModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalImage = document.getElementById('modalImage');
    const modalText = document.getElementById('modalText');
    const modalClose = document.querySelector('.chapter-modal-close');
    
    if (chapterItems.length > 0 && chapterModal) {
        // 清空章节项目内容，只显示标题
        chapterItems.forEach(item => {
            // 获取章节标题
            const title = item.getAttribute('data-title');
            // 清空内容，只显示标题
            item.textContent = title;
            
            // 为每个章节项添加点击事件
            item.addEventListener('click', function() {
                // 获取章节数据
                const title = this.getAttribute('data-title');
                const image = this.getAttribute('data-image');
                const text = this.getAttribute('data-text');
                
                // 更新弹出框内容
                modalTitle.textContent = title;
                modalImage.src = image;
                modalImage.alt = title;
                modalText.innerHTML = text;
                
                // 显示弹出框
                chapterModal.style.display = 'block';
                
                // 禁止背景滚动
                document.body.style.overflow = 'hidden';
            });
        });
        
        // 关闭弹出框
        if (modalClose) {
            modalClose.addEventListener('click', function() {
                chapterModal.style.display = 'none';
                document.body.style.overflow = 'auto'; // 恢复背景滚动
            });
        }
        
        // 点击弹出框外部区域关闭
        window.addEventListener('click', function(event) {
            if (event.target === chapterModal) {
                chapterModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
        
        // ESC键关闭弹出框
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && chapterModal.style.display === 'block') {
                chapterModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 画廊页面交互
    const galleryFilters = document.querySelectorAll('.gallery-filter');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryModal = document.querySelector('.gallery-modal');
    const galleryModalClose = document.querySelector('.gallery-modal-close');
    
    if (galleryFilters.length > 0 && galleryItems.length > 0) {
        galleryFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // 移除所有活动状态
                galleryFilters.forEach(filter => {
                    filter.classList.remove('active');
                });
                
                // 添加当前活动状态
                this.classList.add('active');
                
                // 获取过滤类别
                const category = this.getAttribute('data-category');
                
                // 过滤画廊项目
                galleryItems.forEach(item => {
                    if (category === 'all' || item.getAttribute('data-category') === category) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
        
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                // 获取画廊数据
                const image = this.getAttribute('data-image');
                const title = this.getAttribute('data-title');
                const description = this.getAttribute('data-description');
                
                // 更新模态内容
                document.querySelector('.gallery-modal-image').src = image;
                document.querySelector('.gallery-modal-title').textContent = title;
                document.querySelector('.gallery-modal-description').textContent = description;
                
                // 显示模态
                galleryModal.classList.add('active');
            });
        });
        
        if (galleryModalClose) {
            galleryModalClose.addEventListener('click', function() {
                galleryModal.classList.remove('active');
            });
        }
    }
});
