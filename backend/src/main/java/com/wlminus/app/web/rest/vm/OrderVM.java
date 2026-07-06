package com.wlminus.app.web.rest.vm;

import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
public class OrderVM {

    private List<ProductCartVM> carts;
    private UUID storeId;
    private String deliveryAddress;

    @Data
    public static class ProductCartVM {
        private UUID productId;
        private Long quantity;
        private Long totalPrice;
    }
}
