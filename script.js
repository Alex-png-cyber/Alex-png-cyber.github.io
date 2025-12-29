// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 根据当前页面执行不同的初始化操作
    const currentPage = window.location.pathname;
    
    if (currentPage.endsWith('index.html') || currentPage === '/') {
        // 首页：显示文章列表
        renderPostList();
    } else if (currentPage.endsWith('post.html')) {
        // 文章详情页：显示文章内容
        renderPostDetail();
    }
});

// 渲染文章列表
function renderPostList() {
    const postList = document.getElementById('post-list');
    
    // 检查是否有文章数据
    if (!posts || posts.length === 0) {
        postList.innerHTML = '<p>暂无文章</p>';
        return;
    }
    
    // 渲染文章卡片
    const html = posts.map(post => `
        <div class="post-card">
            <h3 class="post-title">
                <a href="post.html?id=${post.id}">${post.title}</a>
            </h3>
            <div class="post-meta">发布于：${post.date}</div>
            <div class="post-excerpt">${post.excerpt}</div>
            <a href="post.html?id=${post.id}" class="read-more">阅读全文</a>
        </div>
    `).join('');
    
    postList.innerHTML = html;
}

// 渲染文章详情
function renderPostDetail() {
    const postContent = document.getElementById('post-content');
    
    // 获取URL中的文章ID
    const urlParams = new URLSearchParams(window.location.search);
    const postId = parseInt(urlParams.get('id'));
    
    // 查找对应的文章
    const post = posts.find(p => p.id === postId);
    
    if (!post) {
        postContent.innerHTML = '<p>文章不存在或已被删除</p>';
        return;
    }
    
    // 渲染文章内容
    const html = `
        <a href="index.html" class="back-link">← 返回首页</a>
        <h1>${post.title}</h1>
        <div class="post-meta">发布于：${post.date}</div>
        <div class="post-content">${post.content}</div>
    `;
    
    postContent.innerHTML = html;
}
