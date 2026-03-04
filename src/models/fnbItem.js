const db = require('../config/database');

class FnBItem {
    static async getMenu() {
        const items = await db.allAsync('SELECT * FROM FnBItems ORDER BY category, name');

        const categories = {};
        for (const item of items) {
            if (!categories[item.category]) {
                categories[item.category] = {
                    name: item.category,
                    items: []
                };
            }
            categories[item.category].items.push({
                id: item.id,
                name: item.name,
                size: item.size,
                price: item.price,
                isVeg: !!item.isVeg
            });
        }

        return Object.values(categories);
    }

    static async findById(id) {
        return await db.getAsync('SELECT * FROM FnBItems WHERE id = ?', [id]);
    }

    static async addOrder(bookingId, items) {
        let totalFnb = 0;
        for (const item of items) {
            const fnbItem = await this.findById(item.itemId);
            if (fnbItem) {
                await db.runAsync(
                    'INSERT INTO FnBOrders (bookingId, itemId, quantity, priceAtBooking) VALUES (?, ?, ?, ?)',
                    [bookingId, item.itemId, item.quantity, fnbItem.price]
                );
                totalFnb += fnbItem.price * item.quantity;
            }
        }

        // Update booking amount
        await db.runAsync('UPDATE Bookings SET totalAmount = totalAmount + ? WHERE id = ?', [totalFnb, bookingId]);
        return totalFnb;
    }
}

module.exports = FnBItem;
