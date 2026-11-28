export default function FilmCard({film}){
    const {title,genre,year,rating,seats,poster} =film
    const getSeatStatus=(seats)=>{
        if(seats===0){
            return{
                lable:'sold out',
                style: 'bg-red-500/15 text-red-400 border-red-500/20',

            }
        }
        if(seats <= 4){
             return{
                lable:`Only ${seats} seats left`,
                style: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
        }
        
    }
    return {
      lable: 'Available',
      style: 'bg-green-500/15 text-green-400 border-green-500/20',
    }

};
   
const status = getSeatStatus(seats)

    return(
        <>
        <section>
            <img src={poster}  alt={title}  />
            <div>
                <h1>{title}</h1>
                <span>rateing {rating}</span>
                <p>{year} . {genre}</p>
                <span className={status.style}>{status.lable}</span>
               
            </div>
        </section>
        </>
    )
}