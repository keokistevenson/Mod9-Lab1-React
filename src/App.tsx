
import './App.css'
import AlertBox from './components/AlertBox/AlertBox'
import UserProfileCard from './components/UserProfileCard/UserProfileCard'
import ProductDisplay from './components/ProductDisplay/ProductDisplay'
import type { User, Product } from './types';


function App() {

  const user1: User = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Senior Software Engineer',
    avatarUrl: 'https://example.com/avatar.jpg'
  };

  const user2: User = {
    id: '2',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    role: 'Human Resources Clerk',
    avatarUrl: 'https://example.com/avatar.jpg'
  };

  const rottenVeggies: Product = {
    id: 'RTTN-GIVEAWAY',
    name: 'Rotten Veggies',
    price: 99.99,
    description: 'High Quality Produce',
    imageUrl: 'https://example.com/veggies.jpg',
    inStock: true
  };

  const bustedTV: Product = {
    id: 'BUSTED-TV',
    name: 'Busted TV',
    price: 999.99,
    description: '4K UHD TV with a cracked screen',
    imageUrl: 'https://example.com/tv.jpg',
    inStock: true
  };

  const mildewClothing: Product = {
    id: 'MILDEW-CLOTHING',
    name: 'Mildew-Stained Clothing',
    price: 19.99,
    description: 'Bundle of 5 shirts with a strong musty smell and visible mildew stains',
    imageUrl: 'https://example.com/clothing.jpg',
    inStock: false
  };



  return (
    <>
      <AlertBox
        type="info"
        message="This is an info alert!"
      />

      <AlertBox
        type="error"
        message="This is an error alert!"
        onClose={() => alert("You are closing!")}
      >
        <p>I wanted to use the children part.</p>
      </AlertBox>

      <UserProfileCard
        user={user1}
        showEmail={true}
        showRole={true}
        onEdit={(userId) => alert(`Editing user with ID: ${userId}`)}
      >
        <p>Upcoming 20 year anniversary!</p>
      </UserProfileCard>

      <UserProfileCard
        user={user2}
        showEmail={false}
        showRole={true}
      />

      <ProductDisplay
        product={{
          id: rottenVeggies.id,
          name: rottenVeggies.name,
          price: rottenVeggies.price,
          description: rottenVeggies.description,
          imageUrl: rottenVeggies.imageUrl,
          inStock: rottenVeggies.inStock
        }}
        showDescription={true}
        showStockStatus={true}
        onAddToCart={(productId) => alert(`Added product with ID: ${productId} to cart`)}
      >
        <p>On Sale Now!</p>
      </ProductDisplay>

      <ProductDisplay
        product={{
          id: bustedTV.id,
          name: bustedTV.name,
          price: bustedTV.price,
          description: bustedTV.description,
          imageUrl: bustedTV.imageUrl,
          inStock: bustedTV.inStock
        }}
        showDescription={true}
        showStockStatus={true}
        onAddToCart={(productId) => alert(`Added product with ID: ${productId} to cart`)}
      >
        <p>Great Value! Hurry before its gone!</p>
      </ProductDisplay>

      <ProductDisplay
        product={{
          id: mildewClothing.id,
          name: mildewClothing.name,
          price: mildewClothing.price,
          description: mildewClothing.description,
          imageUrl: mildewClothing.imageUrl,
          inStock: mildewClothing.inStock
        }}
        showDescription={true}
        showStockStatus={true}
        onAddToCart={(productId) => alert(`Added product with ID: ${productId} to cart`)}
      >
        <p>Auctioned</p>
      </ProductDisplay>

    </>
  )
}

export default App
