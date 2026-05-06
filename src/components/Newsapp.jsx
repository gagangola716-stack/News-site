import React, { useEffect, useState } from 'react'
import logo from '../images/logoImage.png'
import Card from './Card'
import { Link, useParams } from 'react-router-dom'

const CategoryNews = () => {

    const [search, setSearch] = useState("")
    const [newsData, setNewsData] = useState(null)
    const [debounce, setDebounce] = useState("")

    const { category } = useParams()

    const ApiKey = `5e59f7a5956043059cc3fc49d37aa1b5`

    const getData = async (query) => {
        try {
            const response = await fetch(
                `https://newsapi.org/v2/everything?q=${query}&apiKey=${ApiKey}`
            )
            const data = await response.json()
            setNewsData(data)
        } catch (error) {
            console.error('Error fetching news data:', error)
        }
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounce(search)
        }, 500)

        return () => clearTimeout(timer)
    }, [search])

    useEffect(() => {
        const query = debounce || category || "sports"
        getData(query)
    }, [debounce, category])

    const input = (e) => {
        setSearch(e.target.value)
    }

    const keyPress = (e) => {
        if (e.key === 'Enter') {
            getData(search || category || "sports")
        }
    }

    const headingChange = () => {
        if (search || category) {
            return (
                <h2 className="heading text-center mt-4">
                    News - Top {search || category} Headlines
                </h2>
            )
        } else {
            return (
                <h2 className="heading text-center mt-4">
                    Stay Updated with the Latest News
                </h2>
            )
        }
    }

    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-dark pt-3 pb-3" data-bs-theme="dark">
                <div className="container-fluid">
                    <img className="navbar-logo" src={logo} alt="Logo" />
                    <a className="navbar-brand" href="#">Your News</a>

                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarColor01">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarColor01">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li><Link className="nav-Link" to="/home">Home</Link></li>
                            <li><Link className="nav-Link" to="/general">General</Link></li>
                            <li><Link className="nav-Link" to="/business">Business</Link></li>
                            <li><Link className="nav-Link" to="/sports">Sports</Link></li>
                            <li><Link className="nav-Link" to="/health">Health</Link></li>
                            <li><Link className="nav-Link" to="/entertainment">Entertainment</Link></li>
                            <li><Link className="nav-Link" to="/technology">Technology</Link></li>
                        </ul>

                        <div className='d-flex'>
                            <input
                                className="form-control"
                                type="text"
                                placeholder='Explore news...'
                                value={search}
                                onChange={input}
                                onKeyDown={keyPress}
                            />
                            <button className="btn btn-primary" onClick={() => getData(search)}>
                                Search
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {headingChange()}

            <div>
                {newsData?.articles?.length ? (
                    <Card newsData={newsData} />
                ) : (
                    <h2 className="heading text-center mt-4">No data found</h2>
                )}
            </div>
        </div>
    )
}

export default CategoryNews
