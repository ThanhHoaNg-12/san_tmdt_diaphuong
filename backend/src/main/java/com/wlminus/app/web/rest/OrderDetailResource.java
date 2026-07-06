package com.wlminus.app.web.rest;

import com.wlminus.app.domain.OrderDetail;
import com.wlminus.app.repository.OrderDetailRepository;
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
 * REST controller for managing {@link com.wlminus.app.domain.OrderDetail}.
 */
@RestController
@RequestMapping("/api/order-details")
@Transactional
public class OrderDetailResource {

    private static final Logger LOG = LoggerFactory.getLogger(OrderDetailResource.class);

    private static final String ENTITY_NAME = "orderDetail";

    @Value("${jhipster.clientApp.name}")
    private String applicationName;

    private final OrderDetailRepository orderDetailRepository;

    public OrderDetailResource(OrderDetailRepository orderDetailRepository) {
        this.orderDetailRepository = orderDetailRepository;
    }

    /**
     * {@code POST  /order-details} : Create a new orderDetail.
     *
     * @param orderDetail the orderDetail to create.
     * @return the {@link ResponseEntity} with status {@code 201 (Created)} and with body the new orderDetail, or with status {@code 400 (Bad Request)} if the orderDetail has already an ID.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PostMapping("")
    public ResponseEntity<OrderDetail> createOrderDetail(@RequestBody OrderDetail orderDetail) throws URISyntaxException {
        LOG.debug("REST request to save OrderDetail : {}", orderDetail);
        if (orderDetail.getId() != null) {
            throw new BadRequestAlertException("A new orderDetail cannot already have an ID", ENTITY_NAME, "idexists");
        }
        orderDetail = orderDetailRepository.save(orderDetail);
        return ResponseEntity.created(new URI("/api/order-details/" + orderDetail.getId()))
            .headers(HeaderUtil.createEntityCreationAlert(applicationName, true, ENTITY_NAME, orderDetail.getId().toString()))
            .body(orderDetail);
    }

    /**
     * {@code PUT  /order-details/:id} : Updates an existing orderDetail.
     *
     * @param id the id of the orderDetail to save.
     * @param orderDetail the orderDetail to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated orderDetail,
     * or with status {@code 400 (Bad Request)} if the orderDetail is not valid,
     * or with status {@code 500 (Internal Server Error)} if the orderDetail couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PutMapping("/{id}")
    public ResponseEntity<OrderDetail> updateOrderDetail(
        @PathVariable(value = "id", required = false) final UUID id,
        @RequestBody OrderDetail orderDetail
    ) throws URISyntaxException {
        LOG.debug("REST request to update OrderDetail : {}, {}", id, orderDetail);
        if (orderDetail.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, orderDetail.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!orderDetailRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        orderDetail = orderDetailRepository.save(orderDetail);
        return ResponseEntity.ok()
            .headers(HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, orderDetail.getId().toString()))
            .body(orderDetail);
    }

    /**
     * {@code PATCH  /order-details/:id} : Partial updates given fields of an existing orderDetail, field will ignore if it is null
     *
     * @param id the id of the orderDetail to save.
     * @param orderDetail the orderDetail to update.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the updated orderDetail,
     * or with status {@code 400 (Bad Request)} if the orderDetail is not valid,
     * or with status {@code 404 (Not Found)} if the orderDetail is not found,
     * or with status {@code 500 (Internal Server Error)} if the orderDetail couldn't be updated.
     * @throws URISyntaxException if the Location URI syntax is incorrect.
     */
    @PatchMapping(value = "/{id}", consumes = { "application/json", "application/merge-patch+json" })
    public ResponseEntity<OrderDetail> partialUpdateOrderDetail(
        @PathVariable(value = "id", required = false) final UUID id,
        @RequestBody OrderDetail orderDetail
    ) throws URISyntaxException {
        LOG.debug("REST request to partial update OrderDetail partially : {}, {}", id, orderDetail);
        if (orderDetail.getId() == null) {
            throw new BadRequestAlertException("Invalid id", ENTITY_NAME, "idnull");
        }
        if (!Objects.equals(id, orderDetail.getId())) {
            throw new BadRequestAlertException("Invalid ID", ENTITY_NAME, "idinvalid");
        }

        if (!orderDetailRepository.existsById(id)) {
            throw new BadRequestAlertException("Entity not found", ENTITY_NAME, "idnotfound");
        }

        Optional<OrderDetail> result = orderDetailRepository
            .findById(orderDetail.getId())
            .map(existingOrderDetail -> {
                if (orderDetail.getTotalPrice() != null) {
                    existingOrderDetail.setTotalPrice(orderDetail.getTotalPrice());
                }

                return existingOrderDetail;
            })
            .map(orderDetailRepository::save);

        return ResponseUtil.wrapOrNotFound(
            result,
            HeaderUtil.createEntityUpdateAlert(applicationName, true, ENTITY_NAME, orderDetail.getId().toString())
        );
    }

    /**
     * {@code GET  /order-details} : get all the orderDetails.
     *
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and the list of orderDetails in body.
     */
    @GetMapping("")
    public List<OrderDetail> getAllOrderDetails() {
        LOG.debug("REST request to get all OrderDetails");
        return orderDetailRepository.findAll();
    }

    /**
     * {@code GET  /order-details/:id} : get the "id" orderDetail.
     *
     * @param id the id of the orderDetail to retrieve.
     * @return the {@link ResponseEntity} with status {@code 200 (OK)} and with body the orderDetail, or with status {@code 404 (Not Found)}.
     */
    @GetMapping("/{id}")
    public ResponseEntity<OrderDetail> getOrderDetail(@PathVariable("id") UUID id) {
        LOG.debug("REST request to get OrderDetail : {}", id);
        Optional<OrderDetail> orderDetail = orderDetailRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(orderDetail);
    }

    /**
     * {@code DELETE  /order-details/:id} : delete the "id" orderDetail.
     *
     * @param id the id of the orderDetail to delete.
     * @return the {@link ResponseEntity} with status {@code 204 (NO_CONTENT)}.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrderDetail(@PathVariable("id") UUID id) {
        LOG.debug("REST request to delete OrderDetail : {}", id);
        orderDetailRepository.deleteById(id);
        return ResponseEntity.noContent()
            .headers(HeaderUtil.createEntityDeletionAlert(applicationName, true, ENTITY_NAME, id.toString()))
            .build();
    }
}
