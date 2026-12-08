import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';

function PostComments({ postId }) {
  const { data: comments, loading, error, refetch } = useFetch(`${API_URL}/posts/${postId}/comments`);

  return (
    <div className="comments">
      <h4>Comments</h4>
      {loading && <Spinner label="Loading comments..." />}
      {error && <ErrorMessage message={`Could not load comments. ${error}`} onRetry={refetch} />}
      {comments?.length === 0 && <p>No comments yet.</p>}
      {comments?.length > 0 && (
        <ul>
          {comments.map((comment) => (
            <li key={comment.id}>
              <strong>{comment.name}</strong>
              <span>{comment.email}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PostComments;
