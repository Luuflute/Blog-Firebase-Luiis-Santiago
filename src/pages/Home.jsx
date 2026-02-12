import React from 'react';
import { Link } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';

const Home = () => {
  const { posts, loading } = useBlog();

  if (loading) return <h2>Cargando... ⏳</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>📝 Blog Público</h1>
      <Link to="/create">
        <button style={{ cursor: 'pointer', padding: '10px', marginBottom: '20px' }}>
          ✍️ Crear Post
        </button>
      </Link>

      {posts.length === 0 ? (
        <p>No hay publicaciones todavía. ¡Sé el primero en escribir!</p>
      ) : (
        posts.map((post) => (
          <div 
            key={post.id} 
            style={{ 
              border: '1px solid #ddd', 
              margin: '10px 0', 
              padding: '10px', 
              borderRadius: '8px' 
            }}
          >
            <h3>{post.title}</h3>
            <Link to={`/post/${post.id}`}>
              <button style={{ cursor: 'pointer' }}>Leer más ➡️</button>
            </Link>
          </div>
        ))
      )}
    </div>
  );
};

export default Home;