import PostsPage from './components/PostsPage';
import TaskManager from './components/TaskManager';
import UsersSection from './components/UsersSection';
import styles from './App.module.css';

function App() {
  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brand}>
            <span className={styles.mark} aria-hidden="true"><span /></span>
            Lab 12
          </div>
          <nav className={styles.nav} aria-label="Lab sections">
            <a href="#posts">Posts</a>
            <a href="#tasks">Tasks</a>
            <a href="#users">Users</a>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Post Explorer</h1>
          <p>Browse posts, read their comments, and manage your own tasks.</p>
        </div>
        <div className={styles.columns}>
          <PostsPage />
          <TaskManager />
        </div>
        <UsersSection />
      </main>

      <footer className={styles.footer}>
        <span>CS-301L · Full Stack Web Development</span>
        <span>API by JSONPlaceholder</span>
      </footer>
    </>
  );
}

export default App;
