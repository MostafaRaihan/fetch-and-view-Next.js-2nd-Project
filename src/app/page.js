import styles from "./page.module.css";
import Link from "next/link";

export default async function Home() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h2>All Posts List</h2>
        <p>-----------------------------------------------------------------------------------</p>
        <ol>
          {posts.map(post => (
            <li key={post.id}>
              <Link href={`/${post.id}`}>{post.title}</Link>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
