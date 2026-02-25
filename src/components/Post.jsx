import React from "react";

function Post({ title, body, author, date, tags = [] }) {
    return (
        <article className="post">
            <header className="post__header">
                <h2 className="post__title">{title}</h2>
                <div className="post__meta">
                    {author && <span className="post__author">By {author}</span>}
                    {date && <span className="post__date">{date}</span>}
                </div>
            </header>
            <p className="post__body">{body}</p>
            {tags.length > 0 && (
                <ul className="post__tags">
                    {tags.map((tag) => (
                        <li key={tag} className="post__tag">
                            #{tag}
                        </li>
                    ))}
                </ul>
            )}
        </article>
    );
}

export default Post;