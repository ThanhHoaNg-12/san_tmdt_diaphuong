package com.wlminus.app.web.rest;

import com.wlminus.app.domain.Store;
import com.wlminus.app.repository.ProductRepository;
import com.wlminus.app.repository.StoreRepository;
import com.wlminus.app.service.dto.ProductDTO;
import com.wlminus.app.service.mapper.ProductMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;
import tech.jhipster.web.util.PaginationUtil;
import tech.jhipster.web.util.ResponseUtil;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/public")
@Slf4j
public class PublicController {

    private final StoreRepository storeRepository;
    private final ProductRepository productRepository;
    private final ProductMapper productMapper;

    @GetMapping("/shop")
    public ResponseEntity<List<Store>> getAllStores(Pageable pageable) {
        log.debug("REST request to get a page of Stores");
        Page<Store> page = storeRepository.findAll(pageable);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(ServletUriComponentsBuilder.fromCurrentRequest(), page);
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    @GetMapping("/shop/{id}")
    public ResponseEntity<Store> getStoreById(@PathVariable("id") UUID id) {
        Optional<Store> store = storeRepository.findById(id);
        return ResponseUtil.wrapOrNotFound(store);
    }

    @GetMapping("/shop/{id}/products")
    public ResponseEntity<List<ProductDTO>> getProductFromStore(@PathVariable("id") UUID id, Pageable pageable) {
        log.debug("REST request to get a page of Products");
        Page<ProductDTO> page = productRepository.getProductByStoreId(id, pageable).map(productMapper::toDto);
        HttpHeaders headers = PaginationUtil.generatePaginationHttpHeaders(ServletUriComponentsBuilder.fromCurrentRequest(), page);
        return ResponseEntity.ok().headers(headers).body(page.getContent());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ProductDTO> getProduct(@PathVariable("id") UUID id) {
        log.debug("REST request to get Product : {}", id);
        Optional<ProductDTO> productDTO = productRepository.findById(id).map(productMapper::toDto);
        return ResponseUtil.wrapOrNotFound(productDTO);
    }
}
