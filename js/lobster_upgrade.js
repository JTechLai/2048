(function () {
  var config = {
    adUnitId: "", // TODO: fill real WeChat rewarded adUnitId
    adMaxPromptsPerRound: 2,
    enableAdButtons: true,
  };

  var adPromptCount = 0;

  function showToast(text) {
    var node = document.querySelector('.lobster-toast');
    if (!node) {
      node = document.createElement('div');
      node.className = 'lobster-toast';
      document.body.appendChild(node);
    }
    node.textContent = text;
    node.classList.add('show');
    window.setTimeout(function () {
      node.classList.remove('show');
    }, 1700);
  }

  function isWeChatMiniGame() {
    return typeof wx !== 'undefined' && !!wx.createRewardedVideoAd;
  }

  function canShowAd() {
    if (adPromptCount >= config.adMaxPromptsPerRound) {
      showToast('本局广告次数已达上限');
      return false;
    }

    if (!isWeChatMiniGame()) {
      showToast('当前为网页调试：广告入口演示模式');
      return false;
    }

    if (!config.adUnitId) {
      showToast('请先配置 adUnitId');
      return false;
    }

    return true;
  }

  function showRewardedAd(kind) {
    if (!canShowAd()) return;

    var ad = wx.createRewardedVideoAd({ adUnitId: config.adUnitId });

    ad.onClose(function (res) {
      if (res && res.isEnded) {
        showToast(kind === 'revive' ? '复活奖励已发放（待接业务逻辑）' : '双倍奖励已发放（待接业务逻辑）');
      } else {
        showToast('未完整观看广告，本次无奖励');
      }
    });

    ad.onError(function () {
      showToast('广告加载失败，请稍后重试');
    });

    ad.load().then(function () {
      return ad.show();
    }).then(function () {
      adPromptCount += 1;
    }).catch(function () {
      showToast('广告加载失败，请稍后重试');
    });
  }

  function resetRoundAdQuota() {
    adPromptCount = 0;
  }

  function bindButtons() {
    var revive = document.querySelector('.ad-revive-button');
    var doub = document.querySelector('.ad-double-button');
    var restart = document.querySelector('.restart-button');
    var retry = document.querySelector('.retry-button');

    if (revive) {
      revive.addEventListener('click', function (e) {
        e.preventDefault();
        showRewardedAd('revive');
      });
    }

    if (doub) {
      doub.addEventListener('click', function (e) {
        e.preventDefault();
        showRewardedAd('double');
      });
    }

    if (restart) {
      restart.addEventListener('click', resetRoundAdQuota);
    }

    if (retry) {
      retry.addEventListener('click', resetRoundAdQuota);
    }

    if (!config.enableAdButtons) {
      var wrap = document.querySelector('.ad-actions');
      if (wrap) wrap.style.display = 'none';
    }
  }

  // expose for mini-game wrapper
  window.Lobster2048 = {
    config: config,
    resetRoundAdQuota: resetRoundAdQuota,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindButtons);
  } else {
    bindButtons();
  }
})();
