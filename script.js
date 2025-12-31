// Load and display posts
async function loadPosts() {
    try {
        const response = await fetch('posts.json');
        const posts = await response.json();

        const container = document.getElementById('posts-container');

        // Sort posts by date (newest first)
        posts.sort((a, b) => new Date(b.date) - new Date(a.date));

        // Display each post
        posts.forEach(post => {
            const postElement = document.createElement('article');
            postElement.className = 'post';

            const dateElement = document.createElement('div');
            dateElement.className = 'post-date';
            dateElement.textContent = formatDate(post.date);

            const contentElement = document.createElement('div');
            contentElement.className = 'post-content';
            contentElement.textContent = post.content;

            postElement.appendChild(dateElement);
            postElement.appendChild(contentElement);
            container.appendChild(postElement);
        });
    } catch (error) {
        console.error('Error loading posts:', error);
        document.getElementById('posts-container').innerHTML = '<p>No posts yet. Start adding your daily thoughts!</p>';
    }
}

// Format date to readable string
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Load posts when page loads
document.addEventListener('DOMContentLoaded', loadPosts);
