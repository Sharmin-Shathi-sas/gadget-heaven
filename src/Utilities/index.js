const addWishList = product =>{
    const wishList = []
    wishList.push(product)
    localStorage.setItem('Wishlist', JSON.stringify(wishList))
}
export {addWishList}