import React from 'react';
import Link from 'next/link';
import styles from "../page.module.css"

const Nav = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();

    return (
        <div>
        <main className={styles.postnav}>
            <h2>All Posts List</h2>
            <hr />
            <br />
            <ol>
            {posts.map((post) => (
                <li key={post.id}>
                <Link href={`/${post.id}`}>{post.title}</Link>
                </li>
            ))}
            </ol>
        </main>
        </div>
    );
};

export default Nav;
