from sqlmodel import Session, select

from app.database import engine
from app.models.product import Product, Category
from app.models.user import User
from app.services.auth import hash_password


def seed_demo_data():
    """Seed database with demo categories, products, and admin user."""
    with Session(engine) as session:
        # Check if already seeded
        if session.exec(select(Product)).first():
            return

        # Admin user
        admin = User(
            email="admin@sweetlayers.com",
            full_name="Sweet Layers Admin",
            hashed_password=hash_password("admin123"),
            is_admin=True,
        )
        session.add(admin)

        # Categories
        categories = [
            Category(name="Birthday Cakes", description="Celebrate with our stunning birthday creations", image_url="https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400"),
            Category(name="Wedding Cakes", description="Elegant tiered cakes for your special day", image_url="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400"),
            Category(name="Cupcakes", description="Perfectly portioned individual treats", image_url="https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400"),
            Category(name="Pastries", description="French-inspired flaky delights", image_url="https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400"),
            Category(name="Custom Cakes", description="Your imagination, our craftsmanship", image_url="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"),
        ]
        for cat in categories:
            session.add(cat)
        session.commit()

        # Products
        products = [
            Product(name="Rose Velvet Dream", description="A luxurious red velvet cake layered with rose-infused cream cheese frosting, adorned with edible rose petals and gold leaf.", base_price=65.00, image_url="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600", is_featured=True, category_id=1),
            Product(name="Chocolate Truffle Tower", description="Rich dark chocolate sponge with Belgian truffle ganache, finished with chocolate shards and cocoa dust.", base_price=75.00, image_url="https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600", is_featured=True, category_id=1),
            Product(name="Caramel Macchiato Cake", description="Coffee-infused layers with salted caramel buttercream and a caramel drip finish.", base_price=70.00, image_url="https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600", is_featured=True, category_id=1),
            Product(name="Strawberry Cloud", description="Light vanilla sponge with fresh strawberry compote and whipped cream frosting.", base_price=55.00, image_url="https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600", is_featured=True, category_id=1),
            Product(name="Lavender Honey Bliss", description="Delicate lavender cake with honey buttercream and dried lavender garnish.", base_price=68.00, image_url="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600", category_id=5),
            Product(name="Classic Tiered Elegance", description="Three-tiered vanilla and almond cake with smooth fondant and sugar flowers.", base_price=350.00, image_url="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600", is_featured=True, category_id=2, sizes="3-tier,4-tier,5-tier", flavors="Vanilla,Almond,Lemon,Champagne"),
            Product(name="Pistachio Rose Cupcakes", description="Pistachio cupcakes topped with rosewater buttercream and crushed pistachios.", base_price=5.50, image_url="https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=600", category_id=3, sizes="6-pack,12-pack,24-pack"),
            Product(name="French Croissant Box", description="Buttery, flaky croissants baked fresh daily. Box of 6.", base_price=24.00, image_url="https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=600", category_id=4, sizes="6-pack,12-pack", flavors="Plain,Chocolate,Almond"),
            Product(name="Matcha White Chocolate", description="Japanese matcha green tea cake with white chocolate ganache layers.", base_price=72.00, image_url="https://images.unsplash.com/photo-1519869325930-281384f7f637?w=600", category_id=5),
            Product(name="Lemon Elderflower", description="Bright lemon cake with elderflower syrup and Swiss meringue buttercream.", base_price=62.00, image_url="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600", category_id=1),
        ]
        for prod in products:
            session.add(prod)

        session.commit()
        print("[SEED] Demo data created successfully")
