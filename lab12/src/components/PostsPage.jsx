import { useEffect, useState } from 'react';
import { API_URL } from '../config';
import { useFetch } from '../hooks/useFetch';
import Accordion from './Accordion';
import AccordionItem from './AccordionItem';
import ButtonGroup from './ButtonGroup';
import NewPostForm from './NewPostForm';
import PostComments from './PostComments';
import Button from './ui/Button';
import Card from './ui/Card';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';
import Spinner from './ui/Spinner';

const pageSize = 5;

function PostsPage() {
  const { data, loading, error, refetch } = useFetch(`${API_URL}/posts?_limit=20`);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [addedPosts, setAddedPosts] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);
  const [deleteRequests, setDeleteRequests] = useState({});

  const posts = [...addedPosts, ...(data ?? [])].filter((post) => !deletedIds.includes(post.id));
  const query = search.trim().toLowerCase();
  const filteredPosts = posts.filter((post) => post.title.toLowerCase().includes(query));
  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const startIndex = (currentPage - 1) * pageSize;
  const visiblePosts = filteredPosts.slice(startIndex, startIndex + pageSize);

  useEffect(() => {
    // Keep the stored page valid when deleting the last post on a page.
    if (!loading && !error && page > pageCount) setPage(pageCount);
  }, [loading, error, page, pageCount]);

  function changeSearch(text) {
    setSearch(text);
    setPage(1);
  }

  function addPost(post) {
    setAddedPosts((current) => [post, ...current]);
    changeSearch('');
  }

  async function deletePost(post) {
    setDeleteRequests((current) => ({ ...current, [post.id]: { pending: true } }));

    try {
      // Local posts have unique UI ids and share the id returned by the demo API.
      const response = await fetch(`${API_URL}/posts/${post.apiId ?? post.id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error(`Request failed (HTTP ${response.status}).`);
      setDeletedIds((current) => [...current, post.id]);
      setDeleteRequests((current) => {
        const next = { ...current };
        delete next[post.id];
        return next;
      });
    } catch (error) {
      setDeleteRequests((current) => ({
        ...current,
        [post.id]: { error: `Could not delete post. ${error.message}` },
      }));
    }
  }

  return (
    <section id="posts" aria-labelledby="posts-heading">
      <div className="section-heading">
        <h2 id="posts-heading">Posts</h2>
        {!loading && !error && (
          <span className="result-count">{filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'}</span>
        )}
      </div>
      <div className="post-stack">
        <Card>
          <SearchInput
            label="Search by title"
            value={search}
            onChange={changeSearch}
            placeholder="Search posts"
          />

          {loading && <Spinner label="Loading posts..." />}
          {error && (
            <div className="list-status">
              <ErrorMessage message={`Could not load posts. ${error}`} onRetry={refetch} />
            </div>
          )}

          {!loading && !error && filteredPosts.length === 0 && (
            <p className="empty-state">No posts found</p>
          )}

          {!loading && !error && visiblePosts.length > 0 && (
            <>
              <Accordion key={`${search}:${currentPage}`}>
                {visiblePosts.map((post) => {
                  const request = deleteRequests[post.id];

                  return (
                    <AccordionItem
                      key={post.id}
                      title={post.title}
                      badge={post.apiId != null ? 'New' : undefined}
                      actions={
                        <Button
                          variant="danger"
                          size="sm"
                          disabled={request?.pending}
                          aria-label={`${request?.pending ? 'Deleting' : 'Delete'} post: ${post.title}`}
                          onClick={() => deletePost(post)}
                        >
                          {request?.pending ? 'Deleting...' : 'Delete'}
                        </Button>
                      }
                      error={request?.error && <ErrorMessage message={request.error} />}
                    >
                      <p className="post-body">{post.body}</p>
                      <PostComments postId={post.apiId ?? post.id} />
                    </AccordionItem>
                  );
                })}
              </Accordion>
              <div className="pagination">
                <p role="status">Page {currentPage} of {pageCount}</p>
                <ButtonGroup label="Post pagination" size="sm" variant="secondary">
                  <Button
                    disabled={currentPage === 1}
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                  >
                    Previous
                  </Button>
                  <Button
                    disabled={currentPage === pageCount}
                    onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                  >
                    Next
                  </Button>
                </ButtonGroup>
              </div>
            </>
          )}
        </Card>

        <Card title="Add a post">
          <NewPostForm onCreated={addPost} />
        </Card>
      </div>
    </section>
  );
}

export default PostsPage;
