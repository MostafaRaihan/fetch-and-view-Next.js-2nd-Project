import styles from "./page.module.css";
import Link from "next/link";

export default async function Home() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = await res.json();

  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.post}><a href="https://github.com/MostafaRaihan" target="blank">Mostafa Raihan</a></h1>
        <br/>
        <br/>
        <h2>All Posts List</h2>
        <br/>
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
