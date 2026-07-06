package com.wlminus.app.web.rest.vm;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ShopUserRegisterVM extends ManagedUserVM {

    private String storeName;

    private String storeAddress;
}
