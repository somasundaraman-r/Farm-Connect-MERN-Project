import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { deleteFeed, setFeed } from '../redux/feedSlice';
import './ViewFeed.css';
import Loading from '../Components/Loading';
import API_BASE_URL from '../apiConfig';
import SupplierNavbar from './SupplierNavbar';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function ViewFeed() {
  const apiUrl = API_BASE_URL;
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 3;

  const token = localStorage.getItem('token');

  const feeds = useSelector(state => state.feed) || [];

  const fetchFeeds = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${apiUrl}/api/v1/feed/getAllFeeds`, {
        headers: { authorization: `Bearer ${token}` }
      });
      dispatch(setFeed(response.data));
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (feeds.length === 0) {
      fetchFeeds();
    } else {
      const newTotalPages = Math.ceil(searchFilteredArray.length / recordsPerPage);
      if (currentPage > newTotalPages) {
        setCurrentPage(newTotalPages || 1);
      }
      setIsLoading(false);
    }
  }, [feeds.length, dispatch]);

  const handleEdit = (id) => {
    navigate(`/supplier/addfeed/${id}`);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${apiUrl}/api/v1/feed/deleteFeed/${id}`, {
        headers: { authorization: `Bearer ${token}` }
      });
      toast.success("Feed deleted successfully!")
      dispatch(deleteFeed(id));
    } catch (error) {
      console.error('Error in deleting the feed:', error);
    }
  };

  const searchFilteredArray = searchValue === ''
    ? feeds
    : feeds.filter(feed =>
      feed.feedName.toLowerCase().includes(searchValue.toLowerCase())
    );


  const totalPages = Math.ceil(searchFilteredArray.length / recordsPerPage);
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = searchFilteredArray.slice(indexOfFirstRecord, indexOfLastRecord);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <>
      <SupplierNavbar />
      <div className="view-feed-container">
        <h2>Feeds</h2>

        <div className="filter-section">
          <input
            type="text"
            placeholder="Search by Feed Name"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>

        {isLoading ? <Loading message={"Loading Feeds..."} /> : (
          <div className="table-section">
            <table>
              <thead>
                <tr>
                  <th>SNo</th>
                  <th>Feed Name</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>Unit</th>
                  <th>Price Per Unit</th>
                  <th>Action</th>
                </tr>
              </thead>
              {!isLoading && currentRecords.length === 0 ? (
                <tbody>
                  <tr>
                    <td colSpan="7">No Feeds</td>
                  </tr>
                </tbody>
              ) : (
                <tbody>
                  {currentRecords.map((feed, index) => (
                    <tr key={feed._id}>
                      <td>{index + 1 + indexOfFirstRecord}</td>
                      <td>{feed.feedName}</td>
                      <td>{feed.type}</td>
                      <td>{feed.description}</td>
                      <td>{feed.unit}</td>
                      <td>{feed.pricePerUnit?.$numberDecimal || "N/A"}</td>
                      <td>
                        <button
                          className="action-btn edit-btn"
                          onClick={() => handleEdit(feed._id)}
                        >
                          Edit
                        </button>
                        <button
                          className="action-btn delete-btn"
                          onClick={() => handleDelete(feed._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              )}
            </table>
          </div>
        )}



        <div className="pagination-section">
          <button disabled={currentPage === 1} onClick={handlePrev}>
            Prev
          </button>
          <span>{`Page ${currentRecords.length === 0 ? 0 : currentPage} of ${totalPages}`}</span>
          <button
            disabled={currentPage === totalPages || currentRecords.length === 0}
            onClick={handleNext}>Next
          </button>
        </div>
      </div>
    </>
  );
}

export default ViewFeed;

