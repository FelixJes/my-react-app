import { Provider } from 'react-redux';
import './postsManager.css';
import { store } from './store';
import PostScreen from './PostScreen';

// Starter for Question 10. Wrap the screen in react-redux's Provider here (Part 1),
// and move the screen itself into a child component that can use the hooks.
export default function PostsManager() {
    return (
        <Provider store={store}>
            <PostScreen></PostScreen>
        </Provider>
    );
}
