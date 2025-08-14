const testMiddleware = (rr) => {
    return (req, res, next) => {
    console.log("authen", rr)
    next()
  }
}

export default testMiddleware