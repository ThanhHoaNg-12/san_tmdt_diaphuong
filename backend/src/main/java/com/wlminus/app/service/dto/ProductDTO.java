package com.wlminus.app.service.dto;

import com.wlminus.app.domain.AppFile;
import com.wlminus.app.domain.Store;
import lombok.Getter;
import lombok.Setter;

import java.io.Serializable;
import java.util.Objects;
import java.util.UUID;

/**
 * A DTO for the {@link com.wlminus.app.domain.Product} entity.
 */
@SuppressWarnings("common-java:DuplicatedBlocks")
@Getter
@Setter
public class ProductDTO implements Serializable {

    private UUID id;
    private String productName;
    private String productCode;
    private Long productPrice;
    private String productDesc;
    private Boolean isActive;
    private Store store;

    private AppFile mainImage;
    private AppFile productImage1;
    private AppFile productImage2;
    private AppFile productImage3;

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof ProductDTO)) {
            return false;
        }

        ProductDTO productDTO = (ProductDTO) o;
        if (this.id == null) {
            return false;
        }
        return Objects.equals(this.id, productDTO.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(this.id);
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "ProductDTO{" +
            "id=" + getId() +
            ", productName='" + getProductName() + "'" +
            ", productCode='" + getProductCode() + "'" +
            ", productPrice=" + getProductPrice() +
            ", productDesc='" + getProductDesc() + "'" +
            ", isActive='" + getIsActive() + "'" +
            ", store=" + getStore() +
            "}";
    }
}
