export function Movie(movie)
{
    const no_image="https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg";
    const image_url=movie.backdrop_path== null ? no_image : `http://image.tmdb.org/t/p/w500${movie.backdrop_path}`;
    return  `<div class="max-w-2xl overflow-hidden bg-white rounded-lg shadow-md dark:bg-gray-800">
    <img class="object-cover w-full h-64" src="${image_url}" alt="The image of movie">

    <div class="p-6">
        <div>
            <a href="#" class="block mt-2 text-xl font-semibold text-gray-800 transition-colors duration-300 transform dark:text-white hover:text-gray-600 hover:underline" tabindex="0" role="link">${movie.original_title}</a>
            <p class="mt-2 text-sm text-gray-600 dark:text-gray-400">${movie.overview}</p>
        </div>

        <div class="mt-4">
            <div class="flex items-center">
               
                <a href="movie.html?id=${movie.id}" >Shiko me shume detakje</a>
            </div>
        </div>
    </div>
</div> `
}