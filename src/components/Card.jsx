import React from 'react'

const Card = ({ newsData }) => {

    //   console.log(newsData)

    const readMore = (url) => {
        window.open(url)
    }

    const article = newsData.articles

    return (
        <div className="row row-cols-1 row-cols-sm-3 row-cols-md-5 g-3">
            {article?.map((curItem, index) => {
                if (!curItem.urlToImage) {
                    return null 
                }else {
            
                return (
                    <div className="album mt-4">
                        <div>
                            
                                <div className="col">
                                    <div className="card bg-dark text-white">
                                        <img className="card-img-top" src={curItem.urlToImage} alt={curItem.title} />

                                        <div className="card-body">
                                            <a className='card-title' onClick={() => readMore(curItem.url)}>
                                                {curItem.title}
                                            </a>

                                            <p className="card-description">
                                                {curItem.description}
                                            </p>

                                            <h6>
                                                Author & PublishedAt
                                            </h6>

                                            <p className='Author'>
                                                Author : {curItem.author}
                                            </p>
                                            <p className='publishedAt'>
                                                PublishedAt : {curItem.publishedAt}
                                            </p>

                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="btn-group">
                                                    <button className="readMore d-inline-flex align-items-center btn btn-primary btn-lg px-4 rounded-pill" type="button"
                                                    onClick={() => readMore(curItem.url)}
                                                    >
                                                        Read more
                                                    </button>
                                                </div>
                                            </div>
                                        </div>  
                                    </div>

                                </div>


                           
                        </div>
                    </div>
                )}
            })}
        </div>
    )
}

export default Card
