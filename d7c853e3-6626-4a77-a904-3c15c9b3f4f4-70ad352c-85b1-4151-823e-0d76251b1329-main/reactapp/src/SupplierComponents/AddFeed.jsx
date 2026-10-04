import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { setFeed, updateFeed } from '../redux/feedSlice';
import axios from 'axios';
import './AddFeed.css';
import API_BASE_URL from '../apiConfig';
import LanguageSwitcher from '../Components/LanguageSwitcher'
import SupplierNavbar from './SupplierNavbar';
import { useTranslation } from 'react-i18next'; 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddFeed = () => {
  const { t } = useTranslation(); 
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const apiUrl = API_BASE_URL;
  const token = localStorage.getItem('token');
 
  const [formData, setFormData] = useState({
    feedName: '',
    type: '',
    description: '',
    unit: '',
    pricePerUnit: '',
  });
 
  const [errors, setErrors] = useState({});
 
  const fetchFeedById = async (id) => {
    const feeds = await axios.get(`${apiUrl}/api/v1/feed/getFeedById/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    setFormData({ ...feeds.data, pricePerUnit: feeds.data.pricePerUnit['$numberDecimal'] });
  };
 
  useEffect(() => {
    if (id) {
      fetchFeedById(id);
    }
  }, []);
 
  const validate = () => {
    const newErrors = {};
    const { feedName, type, description, unit, pricePerUnit } = formData;
 
    // if (!feedName.trim()) newErrors.feedName = `${t('feedName')} ${t('isRequired')}`;
    if (!feedName.trim()) newErrors.feedName = `Feed name is required`;
    // if (!type.trim()) newErrors.type = `${t('type')} ${t('isRequired')}`;
    if (!type.trim()) newErrors.type = `Type is required`;
    // if (!description.trim()) newErrors.description = `${t('description')} ${t('isRequired')}`;
    if (!description.trim()) newErrors.description = `Description is required`;
    // if (!unit.trim()) newErrors.unit = `${t('unit')} ${t('isRequired')}`;
    if (!unit.trim()) newErrors.unit = `Unit is required`;
    // if (!pricePerUnit) {
      // newErrors.pricePerUnit = `${t('pricePerUnit')} ${t('isRequired')}`;
      if (!pricePerUnit) {
        newErrors.pricePerUnit = `Price per unit is required`;
    } else if (isNaN(pricePerUnit)) {
      newErrors.pricePerUnit = t('mustBeNumber');
    } else if (Number(pricePerUnit) <= 0) {
      newErrors.pricePerUnit = t('mustBePositive');
    }
 
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
 
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
 
    if (id) {
      axios.put(`${apiUrl}/api/v1/feed/updateFeed/${id}`, formData, {
        headers: { authorization: `Bearer ${token}` }
      })
        .then(() => {
          dispatch(updateFeed({ ...formData, pricePerUnit: { '$numberDecimal': formData.pricePerUnit } }));
          toast.success("Feed updated successfully!")
          setTimeout(() => {
            navigate('/supplier/viewfeed')
          }, 1500);
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      axios.post(`${apiUrl}/api/v1/feed/addFeed`, formData, {
        headers: { authorization: `Bearer ${token}` }
      })
        .then(async () => {
          const response = await axios.get(`${apiUrl}/api/v1/feed/getAllFeeds`, {
            headers: { authorization: `Bearer ${token}` }
          });
          dispatch(setFeed(response.data));
          toast.success("Feed added successfully!")
          setTimeout(() => {
            navigate('/supplier/viewfeed')
          }, 1500);
        })
        .catch((err) => {
          console.log(err);
        });
    }
 
  
  };
 
  return (
    <>
      <SupplierNavbar />
      {/* <LanguageSwitcher /> */}
      <div className='add-feed-container'>
        {/* <h2>{id ? t('updateHeading') : t('addFeed')}</h2> */}
        <h2>{id ? ('Edit Feed') : ('Add New Feed')}</h2>
        {id && <button className="back-button" onClick={() => navigate(-1)}>{t('back')}</button>}
 
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="feedName" className="required">{t('feedName')}</label>
            <input
              id="feedName"
              name="feedName"
              value={formData.feedName}
              onChange={handleChange}
              placeholder={t('feedName')}
              aria-label={t('feedName')}
            />
            {errors.feedName && <span>{errors.feedName}</span>}
          </div>
 
          <div className="form-group">
            <label htmlFor="type" className="required">{t('type')}</label>
            <input
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              placeholder={t('type')}
              aria-label={t('type')}
            />
            {errors.type && <span>{errors.type}</span>}
          </div>
 
          <div className="form-group">
            <label htmlFor="description" className="required">{t('description')}</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder={t('description')}
              aria-label={t('description')}
            />
            {errors.description && <span>{errors.description}</span>}
          </div>
 
          <div className="form-group">
            <label htmlFor="unit" className="required">{t('unit')}</label>
            <input
              id="unit"
              name="unit"
              value={formData.unit}
              onChange={handleChange}
              placeholder={t('unit')}
              aria-label={t('unit')}
            />
            {errors.unit && <span>{errors.unit}</span>}
          </div>
 
          <div className="form-group">
            <label htmlFor="pricePerUnit" className="required">{t('pricePerUnit')}</label>
            <input
              id="pricePerUnit"
              name="pricePerUnit"
              value={formData.pricePerUnit}
              onChange={handleChange}
              placeholder={t('pricePerUnit')}
              aria-label={t('pricePerUnit')}
            />
            {errors.pricePerUnit && <span>{errors.pricePerUnit}</span>}
          </div>
          <button type="submit">{id ? ('Update Feed') : ('Add Feed')}</button>
          {/* <button type="submit">{id ? t('updateFeed') : t('addFeed')}</button> */}
        </form>
      </div>
    </>
  );
};
 
export default AddFeed;