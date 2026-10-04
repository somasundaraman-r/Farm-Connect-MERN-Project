import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SupplierNavbar from './SupplierNavbar';
import './ViewRequest.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
  fetchRequests,
  setSearchTerm,
  updateRequestStatus, // Assuming this thunk handles the actual API call
} from '../redux/RequestSlice';
import Loading from '../Components/Loading';

const ConfirmDialog = ({ open, title, message, onCancel, onConfirm }) => {
  if (!open) return null;
  return (
    <div className="confirm-dialog-overlay">
      <div className="confirm-dialog-box">
        <h3 className="confirm-dialog-title">{title}</h3>
        <p className="confirm-dialog-message">{message}</p>
        <div className="confirm-dialog-actions">
          <button type="button" onClick={onCancel} className="confirm-cancel-button">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className="confirm-ok-button">
            OK
          </button>
        </div>
      </div>
    </div>
  );
};

const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString();
  } catch {
    return iso || '';
  }
};

const ViewRequest = () => {
  const dispatch = useDispatch();
  const requests = useSelector(state => state.requests.requests);
  const loading = useSelector(state => state.requests.loading);
  const error = useSelector(state => state.requests.error);
  const search = useSelector(state => state.requests.searchTerm);

  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [confirm, setConfirm] = useState({ open: false, req: null, nextStatus: null });
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        await dispatch(fetchRequests());
        console.log('Fetched Requests:', requests)
      } catch (err) {
        console.error('Failed to fetch requests:', err);
      }
    };
    fetchData();
  }, [dispatch]);

  const filtered = (requests || []).filter(r => {
    const q = (search || '').trim().toLowerCase();
    const matchesSearch = (r.feedName || '').toLowerCase().includes(q);
    const matchesStatus = statusFilter ? r.status === statusFilter : true;
    return matchesSearch && matchesStatus;
  });

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter]);

  useEffect(() => {
    if (error) {
      toast.error("Failed to fetch!");
    }
  }, [error]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(page, 1), totalPages);
  const start = (currentPage - 1) * pageSize;
  const end = Math.min(start + pageSize, total);
  const rows = filtered.slice(start, end);

  const showApprove = (status) => status === 'Pending' || status === 'Rejected';
  const showReject = (status) => status === 'Pending' || status === 'Approved';

  const askToChange = (req, nextStatus) => {
    const current = req.status || 'Pending';
    if (current === nextStatus) return;
    setConfirm({ open: true, req, nextStatus });
  };

  const onConfirm = async () => {
    const { req, nextStatus } = confirm;
    if (req && nextStatus) {
      try {
        // Dispatch the async thunk. The unwrap() method is crucial here
        // to handle the promise returned by createAsyncThunk.
        // It will either return the fulfilled value or throw the rejected value.
        await dispatch(updateRequestStatus({ id: req.id, status: nextStatus })).unwrap();
        toast.success(`Request successfully ${nextStatus.toLowerCase()}!`);
        // After successful update, re-fetch the requests to refresh the UI
        dispatch(fetchRequests());
      } catch (err) {
        // err here will be the rejected value from the thunk
        toast.error(`Failed to update request status: ${err.message || err || 'Unknown error'}`);
      } finally {
        setConfirm({ open: false, req: null, nextStatus: null });
      }
    } else {
      setConfirm({ open: false, req: null, nextStatus: null });
    }
  };

  const onCancel = () => setConfirm({ open: false, req: null, nextStatus: null });

  return (
    <>
      <SupplierNavbar />
      <div className="view-request-container">
        <div className="view-request-content">
          <h2 className="view-request-title">Requests</h2>

          <div className="search-filter-container">
            <input
              type="text"
              placeholder="Search by Feed Name"
              value={search}
              onChange={(e) => dispatch(setSearchTerm(e.target.value))}
              className="search-input"
            />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="status-select"
            >
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          <div className="table-container" role="region" aria-live="polite">
            <table className="request-table">
              <thead className="table-header">
                <tr>
                  <th>S/No</th>
                  <th>Feed Name</th>
                  <th>User Name</th>
                  <th>Livestock</th>
                  <th>Quantity</th>
                  <th>Status</th>
                  <th>Request Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody className="table-body">
                {loading ? (
                  <tr>
                    <td colSpan={8}><Loading message={"Loading Requests..."} /></td>
                  </tr>
                ) : error ? (
                  <tr><td colSpan="8" className="error-message">No Requests Found!</td></tr>
                ) : rows.length === 0 ? (
                  <tr><td colSpan="8">No matching requests.</td></tr>
                ) : (
                  rows.map((req, idx) => {
                    const status = req.status || 'Pending';
                    const serial = start + idx + 1;
                    return (
                      <tr key={req.id} className="table-row">
                        <td>{serial}</td>
                        <td className="feed-name-cell">{req.feedName}</td>
                        <td>{req.userName}</td>
                        <td>{req.livestock}</td>
                        <td>{req.quantity}</td>
                        <td>{req.status}</td>
                        <td>{formatDate(req.requestDate)}</td>
                        <td>
                          <div className="action-buttons">
                            {showApprove(status) && (
                              <button
                                onClick={() => askToChange(req, 'Approved')}
                                className="approve-button"
                              >
                                Approve
                              </button>
                            )}
                            {showReject(status) && (
                              <button
                                onClick={() => askToChange(req, 'Rejected')}
                                className="reject-button"
                              >
                                Reject
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {total > 0 && (
            <div className="pagination-container">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="pagination-button"
              >
                Previous
              </button>
              <span className="pagination-info">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="pagination-button"
              >
                Next
              </button>
            </div>
          )}
        </div>

        <ConfirmDialog
          open={confirm.open}
          title="Confirm Status Change"
          message={`Are you sure you want to mark this request as ${confirm.nextStatus}?`}
          onCancel={onCancel}
          onConfirm={onConfirm}
        />
      </div>
    </>
  );
};

export default ViewRequest;