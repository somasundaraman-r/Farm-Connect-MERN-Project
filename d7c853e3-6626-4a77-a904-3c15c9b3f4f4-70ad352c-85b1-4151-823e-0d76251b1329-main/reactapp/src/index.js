import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux'; 
import store from './store.js';
import { QueryClient, QueryClientProvider } from 'react-query'; 
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import './i18n.js';


const queryClient = new QueryClient(); 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <QueryClientProvider client={queryClient}>
      <React.StrictMode>
        <App />
      </React.StrictMode>
    </QueryClientProvider>
  </Provider>
);

reportWebVitals();
