package com.example.inventory.food;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import com.example.inventory.partner.Partner;
import com.example.inventory.partner.PartnerRepository;

@Component
public class DataSeeder {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private DiningTableRepository diningTableRepository;

    @Autowired
    private PartnerRepository partnerRepository;

    @EventListener(ApplicationReadyEvent.class)
    public void seed() {
        if (restaurantRepository.count() > 0) {
            return;
        }

        Partner partner = new Partner();
        partner.setName("Zomato India");
        partner.setEmail("partners@zomato.in");
        partner.setCompany("Zomato Private Limited");
        partner.setApiKey("demo-partner-key-zomato-2026");
        partner.setActive(true);
        partner = partnerRepository.save(partner);

        Restaurant r1 = new Restaurant();
        r1.setName("Grand Kitchen");
        r1.setCuisine("Indian");
        r1.setRating(4.7);
        r1.setLocation("Ground Floor, Main Wing");
        r1.setDeliveryTime(25);
        r1.setDeliveryFee(0);
        r1.setPhone("555-0101");
        r1.setActive(true);
        r1.setPartnerId(partner.getId());
        r1 = restaurantRepository.save(r1);

        Restaurant r2 = new Restaurant();
        r2.setName("Pizza Italia");
        r2.setCuisine("Italian");
        r2.setRating(4.5);
        r2.setLocation("First Floor, East Wing");
        r2.setDeliveryTime(20);
        r2.setDeliveryFee(2.99);
        r2.setPhone("555-0102");
        r2.setActive(true);
        r2.setPartnerId(partner.getId());
        r2 = restaurantRepository.save(r2);

        Restaurant r3 = new Restaurant();
        r3.setName("Dragon Wok");
        r3.setCuisine("Chinese");
        r3.setRating(4.6);
        r3.setLocation("Ground Floor, West Wing");
        r3.setDeliveryTime(30);
        r3.setDeliveryFee(1.99);
        r3.setPhone("555-0103");
        r3.setActive(true);
        r3.setPartnerId(partner.getId());
        r3 = restaurantRepository.save(r3);

        MenuItem m1 = new MenuItem();
        m1.setRestaurant(r1); m1.setName("Breakfast Combo"); m1.setDescription("Eggs, bacon, toast, coffee");
        m1.setPrice(18); m1.setCategory("Breakfast"); m1.setPrepTime(15);
        m1.setRating(4.8); m1.setAvailable(true); m1.setPopular(true);
        menuItemRepository.save(m1);

        MenuItem m2 = new MenuItem();
        m2.setRestaurant(r1); m2.setName("Avocado Toast"); m2.setDescription("Sourdough, avocado, poached egg");
        m2.setPrice(14); m2.setCategory("Breakfast"); m2.setPrepTime(10);
        m2.setRating(4.6); m2.setAvailable(true); m2.setPopular(false);
        m2.setDietary(List.of("Vegetarian"));
        menuItemRepository.save(m2);

        MenuItem m3 = new MenuItem();
        m3.setRestaurant(r1); m3.setName("Grilled Salmon"); m3.setDescription("Fresh salmon, vegetables, lemon");
        m3.setPrice(32); m3.setCategory("Main Course"); m3.setPrepTime(25);
        m3.setRating(4.9); m3.setAvailable(true); m3.setPopular(true);
        m3.setDietary(List.of("Gluten-Free"));
        menuItemRepository.save(m3);

        MenuItem m4 = new MenuItem();
        m4.setRestaurant(r1); m4.setName("Fresh Juice"); m4.setDescription("Orange, apple, or mixed berry");
        m4.setPrice(8); m4.setCategory("Beverages"); m4.setPrepTime(5);
        m4.setRating(4.4); m4.setAvailable(true); m4.setPopular(false);
        m4.setDietary(List.of("Vegan", "Gluten-Free"));
        menuItemRepository.save(m4);

        MenuItem m5 = new MenuItem();
        m5.setRestaurant(r2); m5.setName("Margherita Pizza"); m5.setDescription("Fresh mozzarella, basil, tomato");
        m5.setPrice(22); m5.setCategory("Main Course"); m5.setPrepTime(20);
        m5.setRating(4.7); m5.setAvailable(true); m5.setPopular(false);
        m5.setDietary(List.of("Vegetarian"));
        menuItemRepository.save(m5);

        MenuItem m6 = new MenuItem();
        m6.setRestaurant(r2); m6.setName("Caesar Salad"); m6.setDescription("Romaine, parmesan, croutons");
        m6.setPrice(16); m6.setCategory("Salads"); m6.setPrepTime(8);
        m6.setRating(4.5); m6.setAvailable(true); m6.setPopular(false);
        m6.setDietary(List.of("Vegetarian"));
        menuItemRepository.save(m6);

        MenuItem m7 = new MenuItem();
        m7.setRestaurant(r2); m7.setName("Chocolate Lava Cake"); m7.setDescription("Warm chocolate cake, vanilla ice cream");
        m7.setPrice(12); m7.setCategory("Desserts"); m7.setPrepTime(12);
        m7.setRating(4.9); m7.setAvailable(true); m7.setPopular(true);
        m7.setDietary(List.of("Vegetarian"));
        menuItemRepository.save(m7);

        MenuItem m8 = new MenuItem();
        m8.setRestaurant(r3); m8.setName("Wagyu Beef Steak"); m8.setDescription("Premium wagyu, truffle butter");
        m8.setPrice(65); m8.setCategory("Main Course"); m8.setPrepTime(30);
        m8.setRating(5.0); m8.setAvailable(true); m8.setPopular(false);
        m8.setDietary(List.of("Gluten-Free"));
        menuItemRepository.save(m8);

        MenuItem m9 = new MenuItem();
        m9.setRestaurant(r3); m9.setName("Noodle Bowl"); m9.setDescription("Stir-fried noodles with vegetables");
        m9.setPrice(15); m9.setCategory("Main Course"); m9.setPrepTime(12);
        m9.setRating(4.6); m9.setAvailable(true); m9.setPopular(true);
        menuItemRepository.save(m9);

        MenuItem m10 = new MenuItem();
        m10.setRestaurant(r3); m10.setName("Spring Rolls"); m10.setDescription("Crispy vegetable spring rolls");
        m10.setPrice(9); m10.setCategory("Appetizer"); m10.setPrepTime(8);
        m10.setRating(4.3); m10.setAvailable(true); m10.setPopular(false);
        m10.setDietary(List.of("Vegan"));
        menuItemRepository.save(m10);

        DiningTable t1 = new DiningTable();
        t1.setTableNumber(5); t1.setCapacity(4); t1.setStatus("AVAILABLE");
        diningTableRepository.save(t1);

        DiningTable t2 = new DiningTable();
        t2.setTableNumber(8); t2.setCapacity(2); t2.setStatus("RESERVED");
        diningTableRepository.save(t2);

        DiningTable t3 = new DiningTable();
        t3.setTableNumber(12); t3.setCapacity(6); t3.setStatus("AVAILABLE");
        diningTableRepository.save(t3);
    }
}
