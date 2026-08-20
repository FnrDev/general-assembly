// src/components/HootDetails/HootDetails.jsx
import { useState, useEffect } from "react";
import * as hootService from "../../services/hootService";
import CommentForm from '../CommentForm/CommentForm';
import { useAuth } from "../../context/AuthContext";
import { useParams, Link } from 'react-router';

const HootDetails = (props) => {
  const [hoot, setHoot] = useState(null);
  const { hootId } = useParams();
  const { user } = useAuth()

  useEffect(() => {
    const fetchHoot = async () => {
      const hootData = await hootService.show(hootId);
      setHoot(hootData);
    };
    fetchHoot();
  }, [hootId]);
  console.log("hootId", hootId);

  if (!hoot) return <main>Loading...</main>;

  const handleAddComment = async (commentFormData) => {
    const newComment = await hootService.createComment(hootId, commentFormData)
    setHoot({ ...hoot, comments: [...hoot.comments, newComment] });
  };

  // The HootDetails component function needs to receive props
const HootDetails = (props) => {
  // HootDetails function code here
};

  return (
    <main>
      <section>
        <header>
            <p>{hoot.category.toUpperCase()}</p>
            <h1>{hoot.title}</h1>
            <p>
              {`${hoot.author.username} posted on
              ${new Date(hoot.createdAt).toLocaleDateString()}`}
            </p>
            {/* Add the following */}
            {hoot.author._id === user._id && (
              <>
               <Link to={`/hoots/${hootId}/edit`}>Edit</Link>
                <button onClick={() => props.handleDeleteHoot(hootId)}>Delete</button>
              </>
            )}
          </header>
        <p>{hoot.text}</p>
      </section>
       <section>
        <h2>Comments</h2>
        <CommentForm handleAddComment={handleAddComment} />

        {!hoot.comments.length && <p>There are no comments.</p>}

        {hoot.comments.map((comment) => (
          <article key={comment._id}>
            <header>
              <p>
                {`${comment.author.username} posted on
                ${new Date(comment.createdAt).toLocaleDateString()}`}
              </p>
            </header>
            <p>{comment.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
};

export default HootDetails;
