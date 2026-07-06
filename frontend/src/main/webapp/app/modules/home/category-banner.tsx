import React from 'react';

const CategoryBanner = () => {
  return (
    <div className="banner">
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <div
              className="banner_item align-items-center"
              style={{
                backgroundImage: `url('/content/images/banner_1.jpg')`,
              }}
              data-aos="fade-right"
            >
              <div className="banner_category">
                <a href="categories.html">women&apos;s</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div
              className="banner_item align-items-center"
              style={{
                backgroundImage: `url('/content/images/banner_2.jpg')`,
              }}
              data-aos="fade-up"
            >
              <div className="banner_category">
                <a href="categories.html">accessories&apos;s</a>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div
              className="banner_item align-items-center"
              style={{
                backgroundImage: `url('/content/images/banner_3.jpg')`,
              }}
              data-aos="fade-left"
            >
              <div className="banner_category">
                <a href="categories.html">men&apos;s</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryBanner;
