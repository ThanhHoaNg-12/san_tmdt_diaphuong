package com.wlminus.app.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.io.Serializable;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A Product.
 */
@Entity
@Table(name = "product")
@Getter
@Setter
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Product implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "id")
    private UUID id;

    @Column(name = "product_name")
    private String productName;

    @Column(name = "product_code")
    private String productCode;

    @Column(name = "product_price")
    private Long productPrice;

    @Column(name = "product_desc")
    private String productDesc;

    @Column(name = "is_active")
    private Boolean isActive;

    @ManyToOne(fetch = FetchType.LAZY)
    @JsonIgnoreProperties(value = { "news", "products", "orders" }, allowSetters = true)
    private Store store;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "main_image_id")
    private AppFile mainImage;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_image_id_1")
    private AppFile productImage1;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_image_id_2")
    private AppFile productImage2;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "product_image_id_3")
    private AppFile productImage3;

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Product)) {
            return false;
        }
        return getId() != null && getId().equals(((Product) o).getId());
    }

    @Override
    public int hashCode() {
        // see https://vladmihalcea.com/how-to-implement-equals-and-hashcode-using-the-jpa-entity-identifier/
        return getClass().hashCode();
    }

    // prettier-ignore
    @Override
    public String toString() {
        return "Product{" +
            "id=" + getId() +
            ", productName='" + getProductName() + "'" +
            ", productCode='" + getProductCode() + "'" +
            ", productPrice=" + getProductPrice() +
            ", productDesc='" + getProductDesc() + "'" +
            ", isActive='" + getIsActive() + "'" +
            "}";
    }
}
