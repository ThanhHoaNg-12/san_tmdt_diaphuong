package com.wlminus.app.web.rest;

import com.wlminus.app.domain.StoreOrder;
import com.wlminus.app.repository.StoreOrderRepository;
import com.wlminus.app.web.rest.errors.BadRequestAlertException;
import java.net.URI;
import java.net.URISyntaxException;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import tech.jhipster.web.util.HeaderUtil;
import tech.jhipster.web.util.ResponseUtil;

/**
 * REST controller for managing {@link com.wlminus.app.domain.StoreOrder}.
 */
@RestController
@RequestMapping("/api/store-orders")
@Transactional
public class StoreOrderResource {

    private static final Logger LOG = LoggerFactory.getLogger(StoreOrderResource.class);

    private static final String ENTITY_NAME = "storeOrder";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final StoreOrderRepository storeOrderRepository;

    public StoreOrderResource(StoreOrderRepository storeOrderRepository) {
        this.storeOrderRepository = storeOrderRepository;
    }

    /**
     * {@code POST  /store-orders} : Create a new storeOrder.
     *
     * @param storeOrder the storeOrder to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new storeOrder, or with status {@code 400 (Bad Request)} if the storeOrder has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<StoreOrder> createStoreOrder(@RequestBody StoreOrder storeOrder) throws URISyntaxException {
        LOG.debug("REST request to save StoreOrder : {}", storeOrder);
        if (storeOrder.getId() != null) {
            throw new BadRequestAlertException("A new storeOrder cannot already have an ID", ENTITY_NAME, "idexists");
        }
        storeOrder = storeOrderRepository.save(storeOrder);
        return ResponseEntity.created(new URI("/api/store-orders/" + storeOrder.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, storeOrder.getId().toString()))
            .body(storeOrder);
    }

    /**
     * {@code PUT  /store-orders/:id} : Updates an existing storeOrder.
     *
     * @param id the id of the storeOrder to save.
     * @param storeOrder the storeOrder to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated storeOrder,
     * or with status {@code 400 (Bad Request)} if the storeOrder is not valid,
     * or with status {@code 500 (Internal Server Error)} if the storeOrder couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<StoreOrder> updateStoreOrder(
        @PathVariable(value = "id", required = false) final UUID id,
        @RequestBody StoreOrder storeOrder
    ) throws URISyntaxException {
        LOG.debug("REST request to update StoreOrder : {}, {}", id, storeOrder);
        if (storeOrder.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, storeOrder.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!storeOrderRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        storeOrder = storeOrderRepository.save(storeOrder);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, storeOrder.getId().toString()))
            .body(storeOrder);
    }

    /**
     * {@code PATCH  /store-orders/:id} : Partial updates given fields of an existing storeOrder, field will ignore if it is null
     *
     * @param id the id of the storeOrder to save.
     * @param storeOrder the storeOrder to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated storeOrder,
     * or with status {@code 400 (Bad Request)} if the storeOrder is not valid,
     * or with status {@code 404 (Not Found)} if the storeOrder is not found,
     * or with status {@code 500 (Internal Server Error)} if the storeOrder couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<StoreOrder> partialUpdateStoreOrder(
        @PathVariable(value = "id", required = false) final UUID id,
        @RequestBody StoreOrder storeOrder
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update StoreOrder partially : {}, {}", id, storeOrder);
        if (storeOrder.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, storeOrder.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!storeOrderRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<StoreOrder> result = storeOrderRepository
            .findById(storeOrder.getId())
            .map(existingStoreOrder -> {
                if (storeOrder.getOrderNumber() != null) {
                    existingStoreOrder.setOrderNumber(storeOrder.getOrderNumber());
                }
                if (storeOrder.getTotalPrice() != null) {
                    existingStoreOrder.setTotalPrice(storeOrder.getTotalPrice());
                }
                if (storeOrder.getDeliveryAddress() != null) {
                    existingStoreOrder.setDeliveryAddress(storeOrder.getDeliveryAddress());
                }
                if (storeOrder.getOrderStatus() != null) {
                    existingStoreOrder.setOrderStatus(storeOrder.getOrderStatus());
                }
                if (storeOrder.getIsSuccess() != null) {
                    existingStoreOrder.setIsSuccess(storeOrder.getIsSuccess());
                }

                return existingStoreOrder;
            })
            .map(storeOrderRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, storeOrder.getId().toString())
        );
    }

    /**
     * {@code GET  /store-orders} : get all the storeOrders.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of storeOrders in body.
     */
    @GetMapping("")
    public List<StoreOrder> getAllStoreOrders() {
        LOG.debug("REST request to get all StoreOrders");
        return storeOrderRepository.findAll();
    }

    /**
     * {@code GET  /store-orders/:id} : get the "id" storeOrder.
     *
     * @param id the id of the storeOrder to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the storeOrder, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<StoreOrder> getStoreOrder(@PathVariable("id") UUID id) {
        LOG.debug("REST request to get StoreOrder : {}", id);
        Optional<StoreOrder> storeOrder = storeOrderRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(storeOrder);
    }

    /**
     * {@code DELETE  /store-orders/:id} : delete the "id" storeOrder.
     *
     * @param id the id of the storeOrder to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStoreOrder(@PathVariable("id") UUID id) {
        LOG.debug("REST request to delete StoreOrder : {}", id);
        storeOrderRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, true, ENTITY_NAME, id.toString()))
            .build();
    }
}
