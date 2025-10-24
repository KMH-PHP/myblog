import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/HomeView.vue';
import profile from '../views/ProfileView.vue';
import Welcome from '../views/WelcomView.vue';
import DocsView from '../views/DocsView.vue';
import SigninView from '../views/SigninView.vue';
import RegisterView from '../views/RegisterView.vue';
import Blog from '../views/BlogView.vue';
import Book from '../views/BookView.vue';
import UploadView from '../views/UploadView.vue';
import BookDetail from '../views/BookDetail.vue';
import EditView from '../views/EditView.vue';

const routes = [

{
    path: '/docs', component: DocsView
},
{
    path: '/sign_in', component: SigninView
},
{
    path: '/register', component: RegisterView
},
{
    path: '/', component: Home
},
{
    path: '/profile', component: profile
},
{
    path: '/home', component: Book
},
{
    path: '/upload', component: UploadView
},
{
    path: '/book/:title', component: BookDetail
},
{
    path: '/edit/:id', component: EditView
}
];

export default createRouter({
    history: createWebHistory(),
    routes
})