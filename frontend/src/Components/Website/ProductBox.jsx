import React, { useContext, useState, useEffect } from 'react';
import { Context } from '../../Context/MainContext';
import { useSelector } from 'react-redux';
import axios from 'axios';

const ProductBox = ({ _id, name, options = [], question, image, API_BASE_URL, productImageUrl }) => {
    const { user } = useSelector(store => store);
    const { user: currentUser } = user || {};

    const isStudent = !currentUser?.role;
    const [selectedOption, setSelectedOption] = useState(null);
    const [hasVoted, setHasVoted] = useState(false);
    const [pollOptions, setPollOptions] = useState(options);

    useEffect(() => {
        setPollOptions(options);
    }, [options]);

    // Check if user has already voted
    useEffect(() => {
        if (currentUser && currentUser.votedPolls) {
            setHasVoted(currentUser.votedPolls.includes(_id));
        }
    }, [_id, currentUser]);

    const handleVote = async () => {
        if (!selectedOption) {
            alert("Please select an option to vote.");
            return;
        }

        try {
            const res = await axios.patch(`http://localhost:5000/product/updatecount/${_id}`);

            if (res.data.success) {
                // Update the votes locally
                const updatedOptions = pollOptions.map(opt => {
                    if (opt._id === selectedOption) {
                        return { ...opt, votes: opt.votes + 1 };
                    }
                    return opt;
                });
                setPollOptions(updatedOptions);
                setHasVoted(true);
                alert("Your vote has been recorded!");
            } else {
                alert(res.data.message);
            }
        } catch (error) {
            console.error(error);
            alert("Error submitting vote");
        }
    };

    return (
        <div className='border pt-6 m-3 shadow-lg flex flex-col justify-center items-center rounded-lg p-4 max-w-sm mx-auto bg-white'>
            
            {/* Product Name */}
            <div className='font-semibold text-[16px] mb-2'>{name}</div>

            {/* Poll Question */}
            <div className='mt-2 mb-3 text-center font-medium text-gray-700'>{question}</div>

            {/* Options Grid */}
            <div className='grid grid-cols-2 gap-2 w-full'>
                {pollOptions.length > 0 ? pollOptions.map((opt) => (
                    <div
                        key={opt._id}
                        className={`bg-gray-100 rounded-md p-2 flex justify-between items-center shadow-sm cursor-pointer
                        ${selectedOption === opt._id ? 'border-2 border-blue-500' : ''}
                        ${hasVoted ? 'opacity-60 cursor-not-allowed' : ''}`}
                        onClick={() => !hasVoted && setSelectedOption(opt._id)}
                    >
                        <span className='text-gray-800'>{opt.text}</span>
                        <span className='text-gray-600 font-medium'>{opt.votes}</span>
                    </div>
                )) : (
                    <div className='col-span-2 text-center text-gray-500'>No options available</div>
                )}
            </div>

            {/* Vote Button for Students */}
            {isStudent && (
        <button
            className={`mt-4 px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600
                ${hasVoted ? 'bg-gray-400 cursor-not-allowed' : ''}`}
            disabled={hasVoted}
            onClick={handleVote}
        >
            {hasVoted ? "Already Voted" : "Vote"}
        </button>
    )}
        </div>
    );
};


export default ProductBox;
