import React from 'react';
import styles from "../page.module.css";
import Nav from '../component/page';

const PostDetails = async ({ params }) => {
    const { id } = await params;

    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
    const post = await res.json();

    return (
        <div className={styles.container}>
            <div>
                <Nav/>
            </div>
            <div className={styles.post}>
                <h1>Post Details :</h1>
                <hr />
                <br/>
                <br />
                <h2>Id No. - {post.id}</h2>
                <br />
                <h3>Title is - {post.title}</h3>
            </div>
        </div>
    )
}
export const generateStaticParams = async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    const posts = await res.json();

    return posts.map(post => ({
        id: String(post.id),
    }));
};
export default PostDetails;
