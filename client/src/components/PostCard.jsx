import { Link } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post }) => {
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

const getPlainTextPreview = (markdown, length = 150) => {
    const plainText = markdown
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/<[^>]*>/g, '')
        .replace(/[#>*_~`]/g, '')
        .replace(/^\s*[-+]\s+/gm, '')
        .replace(/^\s*\d+\.\s+/gm, '')
        .replace(/\r?\n/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();

    return plainText.length > length
        ? `${plainText.substring(0, length)}...`
        : plainText;
};

    return (
        <div className="post-card">
            <Link to={`/posts/${post._id}`} className="post-card-link">
                <h2>{post.title}</h2>
                <div className="post-meta">
                    <span className="post-author">By {post.user?.name || 'Unknown'}</span>
                    <span className="post-date">{formatDate(post.createDate)}</span>
                </div>
                <p className="post-preview">
                    {getPlainTextPreview(post.body)}
                </p>
                <span className="read-more">Read more {'\u2192'}</span>
            </Link>
        </div>
    );
};

export default PostCard;