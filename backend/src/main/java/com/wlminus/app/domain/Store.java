package com.wlminus.app.domain;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.io.Serial;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

/**
 * A Store.
 */
@Entity
@Table(name = "store")
@Getter
@Setter
@SuppressWarnings("common-java:DuplicatedBlocks")
public class Store implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "id")
    private UUID id;

    @Column(name = "store_name")
    private String storeName;

    @Column(name = "store_address")
    private String storeAddress;

    @Column(name = "store_desc")
    private String storeDesc;

    @Column(name = "is_active")
    private Boolean isActive;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "avatar_id")
    private AppFile avatar;

    @OneToMany(fetch = FetchType.LAZY, mappedBy = "store")
    @JsonIgnoreProperties(value = { "store" }, allowSetters = true)
    private Set<StoreNews> news = new HashSet<>();

    @OneToMany(fetch = FetchType.LAZY, mappedBy = "store")
    @JsonIgnoreProperties(value = { "store" }, allowSetters = true)
    private Set<Product> products = new HashSet<>();

    @OneToMany(fetch = FetchType.LAZY, mappedBy = "store")
    @JsonIgnoreProperties(value = { "details", "store" }, allowSetters = true)
    private Set<StoreOrder> orders = new HashSet<>();

    @Override
    public boolean equals(Object o) {
        if (this == o) {
            return true;
        }
        if (!(o instanceof Store)) {
            return false;
        }
        return getId() != null && getId().equals(((Store) o).getId());
    }

    @Override
    public int hashCode() {
        return getClass().hashCode();
    }

    @Override
    public String toString() {
        return (
            "Store{" +
            "id=" +
            getId() +
            ", storeName='" +
            getStoreName() +
            "'" +
            ", storeAddress='" +
            getStoreAddress() +
            "'" +
            ", storeDesc='" +
            getStoreDesc() +
            "'" +
            ", isActive='" +
            getIsActive() +
            "'" +
            "}"
        );
    }
}
