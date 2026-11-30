import { redirect } from 'react-router';
import { ApiError } from '../../utils/ApiError';
import { getWatchlist } from './watchlistApi';

export async function myListLoader() {
  try {
    return await getWatchlist();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      throw redirect('/login');
    }

    throw error;
  }
}
