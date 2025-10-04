import axios from "axios";
const instance=axios.create({
    baseURL:"https://api.themoviedb.org/3",
});

/*we can use instance to make requests instead of axios like instance.get('/foo-bar') so it will append foo-bar to the baseurl and send*/

export default instance;