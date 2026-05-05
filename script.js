const profileNameKey = 'instaSenaiProfileName';
const profileAvatarKey = 'instaSenaiProfileAvatar';
const profileBioKey = 'instaSenaiProfileBio';
const postsKey = 'instaSenaiPosts';
const likesKey = 'instaSenaiLikes';
const savedPostsKey = 'instaSenaiSavedPosts';
const taggedPostsKey = 'instaSenaiTaggedPosts';
const commentsKey = 'instaSenaiComments';
let currentTab = 'feed';
let currentPostId = null;

const defaultStories = [
  { title: 'Viagem', text: 'Veja como foi meu dia na praia!' },
  { title: 'Café', text: 'Começando o dia com um café delicioso.' },
  { title: 'Estudo', text: 'Estudando programação e criando meu Insta.' },
  { title: 'Arte', text: 'Nova arte digital pronta para publicar.' },
];

const defaultPosts = [
  {
    id: 'post-1',
    text: 'Primeira publicação no meu InstaSenai! ❤️',
    image: 'assets/image-01.jpg',
    createdAt: 'Agora',
  },
  {
    id: 'post-2',
    text: 'Confira essa imagem incrível! 📸',
    image: 'assets/image-02.jpg',
    createdAt: 'Hoje',
  },
  {
    id: 'post-3',
    text: 'Compartilhando meu dia com vocês! 🌟',
    image: 'assets/image-03.jpg',
    createdAt: 'Hoje',
  },
  {
    id: 'post-4',
    text: 'Mais uma foto linda para o feed! 📷',
    image: 'assets/image-04.jpg',
    createdAt: 'Ontem',
  },
  {
    id: 'post-5',
    text: 'Adicionei likes, stories e consigo mudar meu nome :)',
    image: 'assets/image-05.jpg',
    createdAt: 'Ontem',
  },
  {
    id: 'post-6',
    text: 'Vem conferir mais dessa aventura! 🚀',
    image: 'assets/image-06.jpg',
    createdAt: '2 dias atrás',
  },
  {
    id: 'post-7',
    text: 'Mais um momento especial capturado! ✨',
    image: 'assets/image-07.jpeg',
    createdAt: '3 dias atrás',
  },
];

// Elements
const profileNameLarge = document.getElementById('profileNameLarge');
const profileAvatarLarge = document.getElementById('profileAvatarLarge');
const profileBio = document.getElementById('profileBio');
const postsCount = document.getElementById('postsCount');
const likesCount = document.getElementById('likesCount');
const storiesList = document.getElementById('storiesList');
const feedList = document.getElementById('feedList');
const editProfileBtn = document.getElementById('editProfileBtn');
const uploadAvatarBtn = document.getElementById('uploadAvatarBtn');
const openAvatarBtn = document.getElementById('openAvatarBtn');
const avatarInput = document.getElementById('avatarInput');
const newPostBtn = document.getElementById('newPostBtn');
const storyModal = document.getElementById('storyModal');
const storyModalTitle = document.getElementById('storyModalTitle');
const storyModalText = document.getElementById('storyModalText');
const closeStory = document.getElementById('closeStory');
const postModal = document.getElementById('postModal');
const editModal = document.getElementById('editModal');
const avatarModal = document.getElementById('avatarModal');
const closePost = document.getElementById('closePost');
const closeEdit = document.getElementById('closeEdit');
const closeAvatarModal = document.getElementById('closeAvatarModal');
const publishPostBtn = document.getElementById('publishPostBtn');
const saveProfileBtn = document.getElementById('saveProfileBtn');
const postText = document.getElementById('postText');
const postImageInput = document.getElementById('postImageInput');
const previewImage = document.getElementById('previewImage');
const editProfileName = document.getElementById('editProfileName');
const editProfileBio = document.getElementById('editProfileBio');
const editAvatarInput = document.getElementById('editAvatarInput');
const avatarModalImage = document.getElementById('avatarModalImage');
const postDetailModal = document.getElementById('postDetailModal');
const closePostDetail = document.getElementById('closePostDetail');
const postDetailImage = document.getElementById('postDetailImage');
const postDetailUsername = document.getElementById('postDetailUsername');
const postDetailTime = document.getElementById('postDetailTime');
const postDetailAvatar = document.getElementById('postDetailAvatar');
const postDetailText = document.getElementById('postDetailText');
const postDetailLikeCount = document.getElementById('postDetailLikeCount');
const postDetailLikeBtn = document.getElementById('postDetailLikeBtn');
const deletePostBtn = document.getElementById('deletePostBtn');
const commentsList = document.getElementById('commentsList');
const commentInput = document.getElementById('commentInput');
const commentBtn = document.getElementById('commentBtn');
const modalLayerPostDetail = document.getElementById('modalLayerPostDetail');

// Storage functions
function loadStorage(key, fallback) {
  const stored = localStorage.getItem(key);
  if (!stored) return fallback;
  try {
    return JSON.parse(stored);
  } catch (error) {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getProfileName() {
  return localStorage.getItem(profileNameKey) || 'Meu Perfil';
}

function setProfileName(name) {
  const value = name.trim() || 'Meu Perfil';
  localStorage.setItem(profileNameKey, value);
}

function getProfileAvatar() {
  return localStorage.getItem(profileAvatarKey) || null;
}

function setProfileAvatar(avatar) {
  if (avatar) {
    localStorage.setItem(profileAvatarKey, avatar);
  }
}

function getProfileBio() {
  return localStorage.getItem(profileBioKey) || 'Bem-vindo ao InstaSenai';
}

function setProfileBio(bio) {
  const value = bio.trim() || 'Bem-vindo ao InstaSenai';
  localStorage.setItem(profileBioKey, value);
}

function getPosts() {
  return loadStorage(postsKey, defaultPosts);
}

function savePosts(posts) {
  saveStorage(postsKey, posts);
}

function getLikes() {
  return loadStorage(likesKey, {});
}

function saveLikes(likes) {
  saveStorage(likesKey, likes);
}

function getSavedPosts() {
  return loadStorage(savedPostsKey, ['post-1', 'post-4']);
}

function saveSavedPosts(saved) {
  saveStorage(savedPostsKey, saved);
}

function getTaggedPosts() {
  return loadStorage(taggedPostsKey, ['post-2', 'post-5']);
}

function saveTaggedPosts(tagged) {
  saveStorage(taggedPostsKey, tagged);
}

function getComments(postId) {
  const allComments = loadStorage(commentsKey, {});
  return allComments[postId] || [];
}

function saveComments(postId, comments) {
  const allComments = loadStorage(commentsKey, {});
  allComments[postId] = comments;
  saveStorage(commentsKey, allComments);
}

function toggleSavePost(postId) {
  const saved = getSavedPosts();
  const index = saved.indexOf(postId);
  if (index > -1) {
    saved.splice(index, 1);
  } else {
    saved.push(postId);
  }
  saveSavedPosts(saved);
  renderCurrentTab();
}

function toggleTagPost(postId) {
  const tagged = getTaggedPosts();
  const index = tagged.indexOf(postId);
  if (index > -1) {
    tagged.splice(index, 1);
  } else {
    tagged.push(postId);
  }
  saveTaggedPosts(tagged);
  renderCurrentTab();
}

function updateProfileDisplay() {
  const name = getProfileName();
  const bio = getProfileBio();
  const avatar = getProfileAvatar();
  
  profileNameLarge.textContent = name;
  profileBio.textContent = bio;
  editProfileName.value = name;
  editProfileBio.value = bio;
  
  // Update avatar
  if (avatar) {
    profileAvatarLarge.innerHTML = `<img src="${avatar}" alt="Avatar" />`;
  } else {
    profileAvatarLarge.innerHTML = name.charAt(0).toUpperCase();
  }
}

function renderStories() {
  storiesList.innerHTML = '';
  defaultStories.forEach((story) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'story-card';
    card.innerHTML = `
      <div class="story-circle">${story.title.charAt(0).toUpperCase()}</div>
      <strong>${story.title}</strong>`;
    card.addEventListener('click', () => openStory(story));
    storiesList.appendChild(card);
  });
}

function openStory(story) {
  storyModalTitle.textContent = story.title;
  storyModalText.textContent = story.text;
  storyModal.classList.remove('hidden');
}

function closeModal(modal) {
  modal.classList.add('hidden');
}

function toggleLike(postId) {
  const likes = getLikes();
  likes[postId] = !likes[postId];
  saveLikes(likes);
  renderFeed();
}

function renderFeedItems(postsToShow) {
  const likes = getLikes();
  const saved = getSavedPosts();
  const tagged = getTaggedPosts();
  feedList.innerHTML = '';

  let totalLikes = 0;
  postsToShow.forEach((post) => {
    const liked = Boolean(likes[post.id]);
    totalLikes += liked ? 1 : 0;
    const item = document.createElement('div');
    item.className = 'feed-item';
    item.style.position = 'relative';
    
    if (post.image) {
      item.innerHTML = `
        <img class="feed-image" src="${post.image}" alt="Imagem do post" />
      `;
    } else {
      item.style.background = 'linear-gradient(135deg, #1e1e1e, #262626)';
      item.innerHTML = `
        <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; color:#8e8e8e;">
          Sem imagem
        </div>
      `;
    }
    
    const likeBtn = document.createElement('div');
    likeBtn.style.position = 'absolute';
    likeBtn.style.bottom = '0';
    likeBtn.style.left = '0';
    likeBtn.style.width = '100%';
    likeBtn.style.height = '100%';
    likeBtn.style.display = 'none';
    likeBtn.style.flexDirection = 'column';
    likeBtn.style.alignItems = 'center';
    likeBtn.style.justifyContent = 'center';
    likeBtn.style.background = 'rgba(0,0,0,0.3)';
    likeBtn.style.cursor = 'pointer';
    
    const heart = document.createElement('button');
    heart.style.background = 'none';
    heart.style.border = 'none';
    heart.style.outline = 'none';
    heart.style.color = liked ? '#ff4458' : '#ffffff';
    heart.style.padding = '0';
    heart.style.fontSize = '3rem';
    heart.style.cursor = 'pointer';
    heart.style.transition = 'all 0.2s';
    heart.style.transform = 'scale(1)';
    heart.textContent = liked ? '❤️' : '🤍';
    
    likeBtn.appendChild(heart);
    item.appendChild(likeBtn);
    item.appendChild(likeBtn.cloneNode(true));
    
    item.addEventListener('mouseenter', () => {
      likeBtn.style.display = 'flex';
    });
    
    item.addEventListener('mouseleave', () => {
      likeBtn.style.display = 'none';
    });
    
    // Clique simples no coração
    heart.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleLike(post.id);
    });
    
    item.addEventListener('dblclick', (e) => {
      e.preventDefault();
      
      // Coração central grande
      const mainHeart = document.createElement('div');
      mainHeart.textContent = '❤️';
      mainHeart.style.position = 'absolute';
      mainHeart.style.left = '50%';
      mainHeart.style.top = '50%';
      mainHeart.style.transform = 'translate(-50%, -50%) scale(0)';
      mainHeart.style.fontSize = '5rem';
      mainHeart.style.pointerEvents = 'none';
      mainHeart.style.zIndex = '100';
      mainHeart.style.textShadow = '0 0 20px rgba(255, 68, 88, 0.8)';
      mainHeart.style.filter = 'drop-shadow(0 0 10px rgba(255, 68, 88, 0.6))';
      item.appendChild(mainHeart);
      
      // Animar o coração principal
      requestAnimationFrame(() => {
        mainHeart.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.5s ease-out 0.2s';
        mainHeart.style.transform = 'translate(-50%, -50%) scale(1)';
        mainHeart.style.opacity = '1';
      });
      
      // Criar corações menores ao redor (padrão radiante)
      const smallHearts = 6;
      for (let i = 0; i < smallHearts; i++) {
        const angle = (i / smallHearts) * Math.PI * 2;
        const distance = 80;
        const offsetX = Math.cos(angle) * distance;
        const offsetY = Math.sin(angle) * distance;
        
        const smallHeart = document.createElement('div');
        smallHeart.textContent = '❤️';
        smallHeart.style.position = 'absolute';
        smallHeart.style.left = '50%';
        smallHeart.style.top = '50%';
        smallHeart.style.transform = 'translate(-50%, -50%) scale(0.3)';
        smallHeart.style.fontSize = '2rem';
        smallHeart.style.pointerEvents = 'none';
        smallHeart.style.zIndex = '50';
        smallHeart.style.opacity = '1';
        item.appendChild(smallHeart);
        
        // Animar corações pequenos
        setTimeout(() => {
          smallHeart.style.transition = 'transform 0.4s ease-out, opacity 0.4s ease-out';
          smallHeart.style.transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px)) scale(0)`;
          smallHeart.style.opacity = '0';
        }, 30 + i * 20);
      }
      
      // Animar e remover coração principal
      setTimeout(() => {
        mainHeart.style.opacity = '0';
      }, 300);
      
      setTimeout(() => {
        mainHeart.remove();
        document.querySelectorAll('[style*="position: absolute"][style*="font-size: 2rem"]').forEach((el, idx) => {
          if (idx < smallHearts && el.parentElement === item) el.remove();
        });
      }, 500);
      
      // Atualizar o like
      toggleLike(post.id);
    });
    
    // Abrir modal detalhado ao clicar no item
    item.addEventListener('click', (e) => {
      if (!e.target.closest('button') && e.type !== 'dblclick') {
        openPostDetail(post);
      }
    });
    
    feedList.appendChild(item);
  });

  postsCount.textContent = getPosts().length;
  likesCount.textContent = totalLikes;
}

function renderFeed() {
  const posts = getPosts();
  renderFeedItems(posts);
}

function renderSavedPosts() {
  const allPosts = getPosts();
  const saved = getSavedPosts();
  const postsToShow = allPosts.filter(post => saved.includes(post.id));
  
  if (postsToShow.length === 0) {
    feedList.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #a8a8a8;">Nenhum post salvo ainda</div>';
    return;
  }
  
  renderFeedItems(postsToShow);
}

function renderTaggedPosts() {
  const allPosts = getPosts();
  const tagged = getTaggedPosts();
  const postsToShow = allPosts.filter(post => tagged.includes(post.id));
  
  if (postsToShow.length === 0) {
    feedList.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #a8a8a8;">Nenhuma marcação ainda</div>';
    return;
  }
  
  renderFeedItems(postsToShow);
}

function renderCurrentTab() {
  if (currentTab === 'feed') {
    renderFeed();
  } else if (currentTab === 'saved') {
    renderSavedPosts();
  } else if (currentTab === 'tagged') {
    renderTaggedPosts();
  }
}

function openPostDetail(post) {
  currentPostId = post.id;
  postDetailImage.src = post.image;
  postDetailUsername.textContent = getProfileName();
  postDetailTime.textContent = post.createdAt;
  postDetailText.textContent = post.text;
  
  // Avatar
  const avatar = getProfileAvatar();
  if (avatar) {
    postDetailAvatar.innerHTML = `<img src="${avatar}" alt="Avatar" />`;
  } else {
    postDetailAvatar.innerHTML = getProfileName().charAt(0).toUpperCase();
  }
  
  updatePostDetailLike();
  
  // Renderizar comentários
  renderComments();
  
  postDetailModal.classList.remove('hidden');
}

function updatePostDetailLike() {
  const likes = getLikes();
  const liked = Boolean(likes[currentPostId]);
  
  // Contar apenas os likes do post específico
  let postLikeCount = 0;
  getPosts().forEach(p => {
    if (likes[p.id]) postLikeCount++;
  });
  
  postDetailLikeCount.textContent = postLikeCount;
  postDetailLikeBtn.textContent = liked ? '❤️ Curtido' : '🤍 Curtir';
  postDetailLikeBtn.classList.toggle('liked', liked);
}

function renderComments() {
  const comments = getComments(currentPostId);
  commentsList.innerHTML = '';
  
  if (comments.length === 0) {
    commentsList.innerHTML = '<div style="color: #a8a8a8; text-align: center; padding: 20px; font-size: 0.85rem;">Nenhum comentário ainda</div>';
    return;
  }
  
  comments.forEach((comment, index) => {
    const commentEl = document.createElement('div');
    commentEl.className = 'comment-item';
    commentEl.innerHTML = `
      <strong>${comment.author}</strong>
      <p>${comment.text}</p>
    `;
    
    const deleteBtn = document.createElement('span');
    deleteBtn.className = 'comment-delete';
    deleteBtn.textContent = 'Remover';
    deleteBtn.style.cursor = 'pointer';
    deleteBtn.addEventListener('click', () => {
      const comms = getComments(currentPostId);
      comms.splice(index, 1);
      saveComments(currentPostId, comms);
      renderComments();
    });
    
    commentEl.appendChild(deleteBtn);
    commentsList.appendChild(commentEl);
  });
}

function addComment() {
  const text = commentInput.value.trim();
  if (!text) return;
  
  const comments = getComments(currentPostId);
  comments.push({
    author: getProfileName(),
    text: text
  });
  saveComments(currentPostId, comments);
  commentInput.value = '';
  renderComments();
}

function deletePost() {
  if (confirm('Tem certeza que deseja excluir este post?')) {
    let posts = getPosts();
    posts = posts.filter(p => p.id !== currentPostId);
    savePosts(posts);
    closeModal(postDetailModal);
    renderCurrentTab();
  }
}

function openPostModal() {
  postText.value = '';
  postImageInput.value = '';
  previewImage.innerHTML = '';
  postModal.classList.remove('hidden');
}

function openEditModal() {
  editProfileName.value = getProfileName();
  editProfileBio.value = getProfileBio();
  editAvatarInput.value = '';
  editModal.classList.remove('hidden');
}

function openAvatarView() {
  const avatar = getProfileAvatar();
  if (avatar) {
    avatarModalImage.src = avatar;
    avatarModal.classList.remove('hidden');
  }
}

function publishPost() {
  const text = postText.value.trim();
  if (!text && !postImageInput.files.length) {
    alert('Digite um texto ou selecione uma imagem antes de publicar.');
    return;
  }
  
  const posts = getPosts();
  const newPost = {
    id: `post-${Date.now()}`,
    text: text,
    image: postImageInput.dataset.base64 || '',
    createdAt: 'Agora',
  };
  posts.unshift(newPost);
  savePosts(posts);
  renderFeed();
  closeModal(postModal);
}

function saveProfile() {
  const name = editProfileName.value.trim();
  const bio = editProfileBio.value.trim();
  
  if (!name) {
    alert('Digite um nome de perfil válido.');
    return;
  }
  
  setProfileName(name);
  setProfileBio(bio);
  
  if (editAvatarInput.dataset.base64) {
    setProfileAvatar(editAvatarInput.dataset.base64);
  }
  
  updateProfileDisplay();
  renderFeed();
  closeModal(editModal);
}

// Event listeners - Profile
editProfileBtn.addEventListener('click', openEditModal);
uploadAvatarBtn.addEventListener('click', () => avatarInput.click());
openAvatarBtn.addEventListener('click', openAvatarView);
openAvatarBtn.style.display = getProfileAvatar() ? 'block' : 'none';

// Avatar upload from topbar
avatarInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      setProfileAvatar(event.target.result);
      updateProfileDisplay();
      openAvatarBtn.style.display = 'block';
    };
    reader.readAsDataURL(file);
  }
});

// Avatar upload from edit modal
editAvatarInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      editAvatarInput.dataset.base64 = event.target.result;
    };
    reader.readAsDataURL(file);
  }
});

// Post image preview
postImageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      postImageInput.dataset.base64 = event.target.result;
      previewImage.innerHTML = `<img src="${event.target.result}" alt="Preview" />`;
    };
    reader.readAsDataURL(file);
  }
});

// Posts
newPostBtn.addEventListener('click', openPostModal);
closePost.addEventListener('click', () => closeModal(postModal));
publishPostBtn.addEventListener('click', publishPost);

// Edit profile
saveProfileBtn.addEventListener('click', saveProfile);
closeEdit.addEventListener('click', () => closeModal(editModal));

// Stories
closeStory.addEventListener('click', () => closeModal(storyModal));

// Avatar modal
closeAvatarModal.addEventListener('click', () => closeModal(avatarModal));

// Post detail modal
closePostDetail.addEventListener('click', () => closeModal(postDetailModal));
postDetailLikeBtn.addEventListener('click', () => {
  const likes = getLikes();
  likes[currentPostId] = !likes[currentPostId];
  saveLikes(likes);
  updatePostDetailLike();
  renderCurrentTab();
});
deletePostBtn.addEventListener('click', deletePost);
commentBtn.addEventListener('click', addComment);
commentInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addComment();
});

// Modal layer clicks
document.getElementById('modalLayer').addEventListener('click', () => closeModal(storyModal));
document.getElementById('modalLayer2').addEventListener('click', () => closeModal(postModal));
document.getElementById('modalLayer3').addEventListener('click', () => closeModal(editModal));
document.getElementById('modalLayerAvatar').addEventListener('click', () => closeModal(avatarModal));
document.getElementById('modalLayerPostDetail').addEventListener('click', () => closeModal(postDetailModal));

// Tabs functionality
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', (e) => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    currentTab = e.target.dataset.tab;
    renderCurrentTab();
  });
});

// Initialize
updateProfileDisplay();
renderFeed();
