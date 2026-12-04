
import 'server-only';
import axios from 'axios';

const getWooCommerceClient = () => {
    const baseURL = process.env.WC_API_BASE_URL?.replace(/\/+$/, '');
    const consumerKey = process.env.WP_CONSUMER_KEY;
    const consumerSecret = process.env.WP_CONSUMER_SECRET;

    if (!baseURL || !consumerKey || !consumerSecret) {
        throw new Error('WooCommerce API configuration is incomplete');
    }

    return axios.create({
        baseURL,
        auth: {
            username: consumerKey,
            password: consumerSecret
        },
        timeout: 20000
    });
};

export const fetchFromApiWc = async (endpoint, params = {}) => {
    try {
        const api = getWooCommerceClient();
        const { data } = await api.get(endpoint, { params });
        return data;
    } catch (error) {
        console.error('WooCommerce API error:', {
            status: error.response?.status,
            message: error.message,
            response: error.response?.data
        });

        throw new Error('Unable to fetch WooCommerce data');
    }
};
